import { NextRequest, NextResponse } from "next/server";
import { DASHBOARD_SESSION_COOKIE, isValidSessionToken } from "@/lib/auth/session";
import { absoluteUrl } from "@/lib/http/siteUrl";

const PUBLIC_PATHS = ["/dashboard/login", "/api/admin/login"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(DASHBOARD_SESSION_COOKIE)?.value;
  if (await isValidSessionToken(token)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.redirect(absoluteUrl("/dashboard/login", request.url));
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};
