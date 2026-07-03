/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { DASHBOARD_SESSION_COOKIE, isValidSessionToken } from "@/lib/auth/session";
import { POST } from "./route";

const ORIGINAL_ENV = process.env;

beforeEach(() => {
  process.env = {
    ...ORIGINAL_ENV,
    DASHBOARD_PASSWORD: "correct-horse",
    DASHBOARD_SESSION_SECRET: "test-secret",
  };
});

afterEach(() => {
  process.env = ORIGINAL_ENV;
});

function makeRequest(password: string) {
  return new NextRequest("http://localhost/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
}

describe("POST /api/admin/login", () => {
  it("sets a valid session cookie for the correct password", async () => {
    const response = await POST(makeRequest("correct-horse"));
    expect(response.status).toBe(200);

    const cookie = response.cookies.get(DASHBOARD_SESSION_COOKIE);
    expect(cookie).toBeDefined();
    expect(await isValidSessionToken(cookie?.value)).toBe(true);
  });

  it("rejects an incorrect password with 401 and no cookie", async () => {
    const response = await POST(makeRequest("wrong"));
    expect(response.status).toBe(401);
    expect(response.cookies.get(DASHBOARD_SESSION_COOKIE)).toBeUndefined();
  });
});
