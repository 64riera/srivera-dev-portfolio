import { NextRequest, NextResponse } from "next/server";
import { getRecruiterLink } from "@/lib/db/recruiterLinks";
import { RECRUITER_REF_COOKIE, RECRUITER_REF_MAX_AGE_SECONDS } from "@/lib/analytics/cookies";
import { absoluteUrl } from "@/lib/http/siteUrl";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;
  const link = await getRecruiterLink(code);
  const response = NextResponse.redirect(absoluteUrl("/", request.url));

  if (link) {
    response.cookies.set(RECRUITER_REF_COOKIE, link.code, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: RECRUITER_REF_MAX_AGE_SECONDS,
    });
  }

  return response;
}
