import { randomUUID } from "node:crypto";
import { getDb } from "./client";

export interface CreateVisitInput {
  visitorUid: string;
  isReturning: boolean;
  recruiterCode: string | null;
  entryPath: string;
  landingQuery: string | null;
  referrer: string | null;
  language: string;
  timezone: string | null;
  userAgent: string | null;
  browser: string | null;
  browserVersion: string | null;
  os: string | null;
  deviceType: string | null;
  viewportWidth: number | null;
  viewportHeight: number | null;
  screenWidth: number | null;
  screenHeight: number | null;
  connectionType: string | null;
  ipCountry: string | null;
  ipCity: string | null;
}

export async function createVisit(input: CreateVisitInput): Promise<string> {
  const db = await getDb();
  const id = randomUUID();
  const now = new Date().toISOString();
  await db.execute({
    sql: `INSERT INTO visits (
      id, visitor_uid, is_returning, recruiter_code, started_at, last_seen_at,
      duration_seconds, entry_path, landing_query, pageview_count, max_scroll_percent,
      referrer, language, timezone, user_agent, browser, browser_version, os,
      device_type, viewport_width, viewport_height, screen_width, screen_height,
      connection_type, ip_country, ip_city
    ) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, 1, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      id,
      input.visitorUid,
      input.isReturning ? 1 : 0,
      input.recruiterCode,
      now,
      now,
      input.entryPath,
      input.landingQuery,
      input.referrer,
      input.language,
      input.timezone,
      input.userAgent,
      input.browser,
      input.browserVersion,
      input.os,
      input.deviceType,
      input.viewportWidth,
      input.viewportHeight,
      input.screenWidth,
      input.screenHeight,
      input.connectionType,
      input.ipCountry,
      input.ipCity,
    ],
  });
  return id;
}

export interface TouchVisitInput {
  visitId: string;
  durationSeconds: number;
  maxScrollPercent: number;
  additionalPageViews: number;
}

export async function touchVisit(input: TouchVisitInput): Promise<void> {
  const db = await getDb();
  await db.execute({
    sql: `UPDATE visits SET
      last_seen_at = ?,
      duration_seconds = MAX(duration_seconds, ?),
      max_scroll_percent = MAX(max_scroll_percent, ?),
      pageview_count = pageview_count + ?
      WHERE id = ?`,
    args: [
      new Date().toISOString(),
      input.durationSeconds,
      input.maxScrollPercent,
      input.additionalPageViews,
      input.visitId,
    ],
  });
}

export interface SectionViewInput {
  section: string;
  timeSeconds: number;
}

export async function recordSectionViews(
  visitId: string,
  sections: SectionViewInput[],
): Promise<void> {
  if (sections.length === 0) return;
  const db = await getDb();
  const now = new Date().toISOString();
  for (const { section, timeSeconds } of sections) {
    await db.execute({
      sql: `INSERT INTO section_views (visit_id, section, viewed_at, time_seconds)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(visit_id, section) DO UPDATE SET time_seconds = excluded.time_seconds`,
      args: [visitId, section, now, timeSeconds],
    });
  }
}

export interface PageViewInput {
  path: string;
  viewedAt: string;
}

export async function recordPageViews(
  visitId: string,
  pageViews: PageViewInput[],
): Promise<void> {
  if (pageViews.length === 0) return;
  const db = await getDb();
  for (const { path, viewedAt } of pageViews) {
    await db.execute({
      sql: `INSERT INTO page_views (visit_id, path, viewed_at) VALUES (?, ?, ?)`,
      args: [visitId, path, viewedAt],
    });
  }
}

export interface VisitSummary {
  totalVisits: number;
  uniqueVisitors: number;
  returningVisits: number;
  avgDurationSeconds: number;
  visitsToday: number;
  visitsThisWeek: number;
}

export async function getVisitSummary(): Promise<VisitSummary> {
  const db = await getDb();
  const result = await db.execute(`
    SELECT
      COUNT(*) AS total_visits,
      COUNT(DISTINCT visitor_uid) AS unique_visitors,
      COALESCE(SUM(is_returning), 0) AS returning_visits,
      COALESCE(AVG(duration_seconds), 0) AS avg_duration_seconds,
      COALESCE(SUM(CASE WHEN date(started_at) = date('now') THEN 1 ELSE 0 END), 0) AS visits_today,
      COALESCE(SUM(CASE WHEN started_at >= datetime('now', '-7 days') THEN 1 ELSE 0 END), 0) AS visits_this_week
    FROM visits
  `);
  const row = result.rows[0];
  return {
    totalVisits: Number(row?.total_visits ?? 0),
    uniqueVisitors: Number(row?.unique_visitors ?? 0),
    returningVisits: Number(row?.returning_visits ?? 0),
    avgDurationSeconds: Math.round(Number(row?.avg_duration_seconds ?? 0)),
    visitsToday: Number(row?.visits_today ?? 0),
    visitsThisWeek: Number(row?.visits_this_week ?? 0),
  };
}

export interface BreakdownRow {
  key: string;
  count: number;
}

export type BreakdownColumn = "device_type" | "browser" | "ip_country";

export async function getBreakdown(column: BreakdownColumn): Promise<BreakdownRow[]> {
  const db = await getDb();
  const result = await db.execute(`
    SELECT COALESCE(${column}, 'unknown') AS key, COUNT(*) AS count
    FROM visits
    GROUP BY key
    ORDER BY count DESC
  `);
  return result.rows.map((row) => ({ key: String(row.key), count: Number(row.count) }));
}

export interface VisitDetail {
  id: string;
  startedAt: string;
  lastSeenAt: string;
  durationSeconds: number;
  maxScrollPercent: number;
  browser: string | null;
  os: string | null;
  deviceType: string | null;
  ipCountry: string | null;
  ipCity: string | null;
  sections: { section: string; timeSeconds: number }[];
  pages: { path: string; viewedAt: string }[];
}

export async function getVisitsByRecruiterCode(code: string): Promise<VisitDetail[]> {
  const db = await getDb();
  const visitsResult = await db.execute({
    sql: `SELECT id, started_at, last_seen_at, duration_seconds, max_scroll_percent,
                 browser, os, device_type, ip_country, ip_city
          FROM visits WHERE recruiter_code = ? ORDER BY started_at DESC`,
    args: [code],
  });

  const visits: VisitDetail[] = visitsResult.rows.map((row) => ({
    id: String(row.id),
    startedAt: String(row.started_at),
    lastSeenAt: String(row.last_seen_at),
    durationSeconds: Number(row.duration_seconds),
    maxScrollPercent: Number(row.max_scroll_percent),
    browser: row.browser ? String(row.browser) : null,
    os: row.os ? String(row.os) : null,
    deviceType: row.device_type ? String(row.device_type) : null,
    ipCountry: row.ip_country ? String(row.ip_country) : null,
    ipCity: row.ip_city ? String(row.ip_city) : null,
    sections: [],
    pages: [],
  }));

  for (const visit of visits) {
    const [sectionsResult, pagesResult] = await Promise.all([
      db.execute({
        sql: `SELECT section, time_seconds FROM section_views WHERE visit_id = ?`,
        args: [visit.id],
      }),
      db.execute({
        sql: `SELECT path, viewed_at FROM page_views WHERE visit_id = ? ORDER BY viewed_at ASC`,
        args: [visit.id],
      }),
    ]);
    visit.sections = sectionsResult.rows.map((row) => ({
      section: String(row.section),
      timeSeconds: Number(row.time_seconds),
    }));
    visit.pages = pagesResult.rows.map((row) => ({
      path: String(row.path),
      viewedAt: String(row.viewed_at),
    }));
  }

  return visits;
}
