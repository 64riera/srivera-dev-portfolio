/**
 * @jest-environment node
 */
import { DASHBOARD_SESSION_COOKIE } from "@/lib/auth/session";
import { POST } from "./route";

describe("POST /api/admin/logout", () => {
  it("clears the session cookie", async () => {
    const response = await POST();
    expect(response.status).toBe(200);
    const cookie = response.cookies.get(DASHBOARD_SESSION_COOKIE);
    expect(cookie?.value).toBe("");
  });
});
