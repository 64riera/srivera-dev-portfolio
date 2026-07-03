/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { DASHBOARD_SESSION_COOKIE, createSessionToken } from "@/lib/auth/session";
import { proxy } from "./proxy";

const ORIGINAL_ENV = process.env;

beforeEach(() => {
  process.env = { ...ORIGINAL_ENV, DASHBOARD_SESSION_SECRET: "test-secret" };
});

afterEach(() => {
  process.env = ORIGINAL_ENV;
});

function makeRequest(path: string, cookie?: string) {
  return new NextRequest(`http://localhost${path}`, {
    headers: cookie ? { cookie } : undefined,
  });
}

describe("proxy", () => {
  it("lets an authenticated request through to /dashboard", async () => {
    const token = await createSessionToken();
    const response = await proxy(makeRequest("/dashboard", `${DASHBOARD_SESSION_COOKIE}=${token}`));
    expect(response.status).toBe(200);
  });

  it("redirects an unauthenticated request to /dashboard/login", async () => {
    const response = await proxy(makeRequest("/dashboard"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/dashboard/login");
  });

  it("returns 401 JSON for unauthenticated /api/admin/* requests", async () => {
    const response = await proxy(makeRequest("/api/admin/links"));
    expect(response.status).toBe(401);
  });

  it("allows /dashboard/login without a session", async () => {
    const response = await proxy(makeRequest("/dashboard/login"));
    expect(response.status).toBe(200);
  });

  it("allows /api/admin/login without a session", async () => {
    const response = await proxy(makeRequest("/api/admin/login"));
    expect(response.status).toBe(200);
  });

  it("rejects a tampered session cookie", async () => {
    const response = await proxy(makeRequest("/dashboard", `${DASHBOARD_SESSION_COOKIE}=garbage`));
    expect(response.status).toBe(307);
  });
});
