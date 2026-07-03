import { NextRequest, NextResponse } from "next/server";
import { touchVisit, recordSectionViews, recordPageViews } from "@/lib/db/visits";

interface HeartbeatRequestBody {
  visitId: string;
  durationSeconds: number;
  maxScrollPercent: number;
  sections: { section: string; timeSeconds: number }[];
  pageViews: { path: string; viewedAt: string }[];
}

function isHeartbeatRequestBody(value: unknown): value is HeartbeatRequestBody {
  if (typeof value !== "object" || value === null) return false;
  const body = value as HeartbeatRequestBody;
  return (
    typeof body.visitId === "string" &&
    typeof body.durationSeconds === "number" &&
    typeof body.maxScrollPercent === "number" &&
    Array.isArray(body.sections) &&
    Array.isArray(body.pageViews)
  );
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!isHeartbeatRequestBody(body)) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  await touchVisit({
    visitId: body.visitId,
    durationSeconds: body.durationSeconds,
    maxScrollPercent: body.maxScrollPercent,
    additionalPageViews: body.pageViews.length,
  });
  await recordSectionViews(body.visitId, body.sections);
  await recordPageViews(body.visitId, body.pageViews);

  return NextResponse.json({ ok: true });
}
