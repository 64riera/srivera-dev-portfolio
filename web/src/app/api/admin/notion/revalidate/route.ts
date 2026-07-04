import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { PORTFOLIO_CONTENT_TAG } from "@/lib/notion/content";

export async function POST() {
  // "seconds" is the most aggressive built-in cache-life profile, so a
  // manual refresh takes effect on (near) the next request instead of
  // waiting out the "default" profile's 15-minute revalidation window.
  revalidateTag(PORTFOLIO_CONTENT_TAG, "seconds");
  return NextResponse.json({ ok: true });
}
