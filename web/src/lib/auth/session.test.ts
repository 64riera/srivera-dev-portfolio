/**
 * @jest-environment node
 */
import { createSessionToken, isValidSessionToken, verifyPassword } from "./session";

const ORIGINAL_ENV = process.env;

beforeEach(() => {
  process.env = { ...ORIGINAL_ENV, DASHBOARD_SESSION_SECRET: "test-secret", DASHBOARD_PASSWORD: "correct-horse" };
});

afterEach(() => {
  process.env = ORIGINAL_ENV;
});

describe("createSessionToken / isValidSessionToken", () => {
  it("validates a token it just created", async () => {
    const token = await createSessionToken();
    expect(await isValidSessionToken(token)).toBe(true);
  });

  it("rejects a missing token", async () => {
    expect(await isValidSessionToken(undefined)).toBe(false);
    expect(await isValidSessionToken(null)).toBe(false);
  });

  it("rejects a tampered signature", async () => {
    const token = await createSessionToken();
    const tampered = `${token.split(".")[0]}.deadbeef`;
    expect(await isValidSessionToken(tampered)).toBe(false);
  });

  it("rejects a token signed with a different secret", async () => {
    const token = await createSessionToken();
    process.env.DASHBOARD_SESSION_SECRET = "a-different-secret";
    expect(await isValidSessionToken(token)).toBe(false);
  });

  it("rejects a malformed token", async () => {
    expect(await isValidSessionToken("not-a-valid-token")).toBe(false);
  });
});

describe("verifyPassword", () => {
  it("accepts the configured password", () => {
    expect(verifyPassword("correct-horse")).toBe(true);
  });

  it("rejects any other password", () => {
    expect(verifyPassword("wrong")).toBe(false);
  });

  it("rejects everything when no password is configured", () => {
    delete process.env.DASHBOARD_PASSWORD;
    expect(verifyPassword("correct-horse")).toBe(false);
  });
});
