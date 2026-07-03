import { NextRequest, NextResponse } from "next/server";
import { createVisit } from "@/lib/db/visits";
import { parseUserAgent } from "@/lib/analytics/userAgent";
import { extractClientIp, lookupGeoLocation } from "@/lib/analytics/geoip";
import { RECRUITER_REF_COOKIE } from "@/lib/analytics/cookies";

interface VisitRequestBody {
  language: string;
  referrer: string | null;
  path: string;
  query: string | null;
  timezone: string | null;
  viewportWidth: number | null;
  viewportHeight: number | null;
  screenWidth: number | null;
  screenHeight: number | null;
  connectionType: string | null;
  visitorUid: string;
  isReturning: boolean;
}

function isVisitRequestBody(value: unknown): value is VisitRequestBody {
  if (typeof value !== "object" || value === null) return false;
  const body = value as VisitRequestBody;
  return (
    typeof body.language === "string" &&
    typeof body.path === "string" &&
    typeof body.visitorUid === "string" &&
    typeof body.isReturning === "boolean"
  );
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!isVisitRequestBody(body)) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const recruiterCode = request.cookies.get(RECRUITER_REF_COOKIE)?.value ?? null;
  const userAgent = request.headers.get("user-agent");
  const { browser, browserVersion, os, deviceType } = parseUserAgent(userAgent);
  const clientIp = extractClientIp(request.headers);
  const { country, city } = await lookupGeoLocation(clientIp);

  const visitId = await createVisit({
    visitorUid: body.visitorUid,
    isReturning: body.isReturning,
    recruiterCode,
    entryPath: body.path,
    landingQuery: body.query,
    referrer: body.referrer,
    language: body.language,
    timezone: body.timezone,
    userAgent,
    browser,
    browserVersion,
    os,
    deviceType,
    viewportWidth: body.viewportWidth,
    viewportHeight: body.viewportHeight,
    screenWidth: body.screenWidth,
    screenHeight: body.screenHeight,
    connectionType: body.connectionType,
    ipCountry: country,
    ipCity: city,
  });

  return NextResponse.json({ visitId });
}
