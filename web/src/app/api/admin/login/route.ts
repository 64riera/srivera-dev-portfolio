import { NextRequest, NextResponse } from "next/server";
import { verifyPassword, createSessionToken, DASHBOARD_SESSION_COOKIE } from "@/lib/auth/session";

interface LoginRequestBody {
  password: string;
}

function isLoginRequestBody(value: unknown): value is LoginRequestBody {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as LoginRequestBody).password === "string"
  );
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!isLoginRequestBody(body) || !verifyPassword(body.password)) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = await createSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(DASHBOARD_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
