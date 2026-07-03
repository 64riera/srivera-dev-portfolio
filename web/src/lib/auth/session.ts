const SESSION_VALUE = "authenticated";
export const DASHBOARD_SESSION_COOKIE = "sr_session";

const encoder = new TextEncoder();

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function getKey(): Promise<CryptoKey> {
  const secret = process.env.DASHBOARD_SESSION_SECRET;
  if (!secret) {
    throw new Error("DASHBOARD_SESSION_SECRET is not set");
  }
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

/** Signed session cookie value: no user accounts, just proof the dashboard password was entered. */
export async function createSessionToken(): Promise<string> {
  const key = await getKey();
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(SESSION_VALUE));
  return `${SESSION_VALUE}.${toHex(signature)}`;
}

export async function isValidSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const [value, signatureHex] = token.split(".");
  if (!value || !signatureHex || value !== SESSION_VALUE) return false;
  const key = await getKey();
  const expected = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return timingSafeEqualString(toHex(expected), signatureHex);
}

export function verifyPassword(password: string): boolean {
  const expected = process.env.DASHBOARD_PASSWORD;
  if (!expected) return false;
  return timingSafeEqualString(password, expected);
}
