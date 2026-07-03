"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { getCookie, setCookie, generateId } from "@/lib/analytics/clientCookies";

const VISITOR_UID_COOKIE = "sr_uid";
const VISITOR_UID_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
const VISIT_ID_STORAGE_KEY = "sr_visit_id";
const HEARTBEAT_INTERVAL_MS = 15_000;
const TRACKED_SECTIONS = ["about", "experience", "project", "stack", "education", "contact"];
const EXCLUDED_PATH_PREFIX = "/dashboard";

interface SectionTiming {
  visibleSince: number | null;
  accumulatedMs: number;
}

interface PageViewEntry {
  path: string;
  viewedAt: string;
}

function getOrCreateVisitorUid(): { uid: string; isReturning: boolean } {
  const existing = getCookie(VISITOR_UID_COOKIE);
  if (existing) return { uid: existing, isReturning: true };
  const uid = generateId();
  setCookie(VISITOR_UID_COOKIE, uid, VISITOR_UID_MAX_AGE_SECONDS);
  return { uid, isReturning: false };
}

/**
 * Mounted once in the root layout. Tracks anonymous visit metadata, time on
 * site, section dwell time and internal navigation, batched via periodic
 * sendBeacon heartbeats. Disabled on /dashboard so the owner never tracks
 * their own admin sessions.
 */
export function VisitorTracker() {
  const pathname = usePathname();
  const enabled = !pathname.startsWith(EXCLUDED_PATH_PREFIX);

  const visitIdRef = useRef<string | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const maxScrollRef = useRef(0);
  const sectionTimingsRef = useRef<Map<string, SectionTiming>>(new Map());
  const pendingPageViewsRef = useRef<PageViewEntry[]>([]);
  const previousPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled) return undefined;

    let cancelled = false;
    startedAtRef.current = Date.now();

    async function ensureVisit() {
      const existingId = window.sessionStorage.getItem(VISIT_ID_STORAGE_KEY);
      if (existingId) {
        visitIdRef.current = existingId;
        return;
      }
      const { uid, isReturning } = getOrCreateVisitorUid();
      try {
        const connection = (
          navigator as Navigator & { connection?: { effectiveType?: string } }
        ).connection;
        const response = await fetch("/api/track/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language: navigator.language,
            referrer: document.referrer || null,
            path: window.location.pathname,
            query: window.location.search || null,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? null,
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight,
            screenWidth: window.screen?.width ?? null,
            screenHeight: window.screen?.height ?? null,
            connectionType: connection?.effectiveType ?? null,
            visitorUid: uid,
            isReturning,
          }),
        });
        if (cancelled || !response.ok) return;
        const data: { visitId: string } = await response.json();
        visitIdRef.current = data.visitId;
        window.sessionStorage.setItem(VISIT_ID_STORAGE_KEY, data.visitId);
      } catch {
        // Tracking must never break the site; silently give up on this visit.
      }
    }

    function updateMaxScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const percent = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 100;
      maxScrollRef.current = Math.max(maxScrollRef.current, Math.min(percent, 100));
    }

    function sendHeartbeat() {
      const visitId = visitIdRef.current;
      if (!visitId) return;

      const now = Date.now();
      for (const timing of sectionTimingsRef.current.values()) {
        if (timing.visibleSince !== null) {
          timing.accumulatedMs += now - timing.visibleSince;
          timing.visibleSince = now;
        }
      }

      const sections = Array.from(sectionTimingsRef.current.entries())
        .filter(([, timing]) => timing.accumulatedMs > 0)
        .map(([section, timing]) => ({
          section,
          timeSeconds: Math.round(timing.accumulatedMs / 1000),
        }));

      const pageViews = pendingPageViewsRef.current;
      pendingPageViewsRef.current = [];

      const payload = JSON.stringify({
        visitId,
        durationSeconds: Math.round((now - (startedAtRef.current ?? now)) / 1000),
        maxScrollPercent: maxScrollRef.current,
        sections,
        pageViews,
      });

      const sent = navigator.sendBeacon?.(
        "/api/track/heartbeat",
        new Blob([payload], { type: "application/json" }),
      );
      if (!sent) {
        void fetch("/api/track/heartbeat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        sendHeartbeat();
      }
    }

    void ensureVisit();
    updateMaxScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const section = entry.target.id;
          const timing = sectionTimingsRef.current.get(section) ?? {
            visibleSince: null,
            accumulatedMs: 0,
          };
          if (entry.isIntersecting) {
            timing.visibleSince = Date.now();
          } else if (timing.visibleSince !== null) {
            timing.accumulatedMs += Date.now() - timing.visibleSince;
            timing.visibleSince = null;
          }
          sectionTimingsRef.current.set(section, timing);
        }
      },
      { threshold: 0.5 },
    );

    for (const id of TRACKED_SECTIONS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    window.addEventListener("scroll", updateMaxScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", sendHeartbeat);
    const interval = window.setInterval(sendHeartbeat, HEARTBEAT_INTERVAL_MS);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearInterval(interval);
      window.removeEventListener("scroll", updateMaxScroll);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", sendHeartbeat);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    if (previousPathRef.current !== null && previousPathRef.current !== pathname) {
      pendingPageViewsRef.current.push({ path: pathname, viewedAt: new Date().toISOString() });
    }
    previousPathRef.current = pathname;
  }, [enabled, pathname]);

  return null;
}
