export interface GeoLocation {
  country: string | null;
  city: string | null;
}

const PRIVATE_IP_PATTERN = /^(127\.|10\.|192\.168\.|::1$)/;

export function extractClientIp(headers: Headers): string | null {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip");
}

/** Best-effort, free IP geolocation (ipapi.co, no key). Degrades to nulls on any failure. */
export async function lookupGeoLocation(ip: string | null): Promise<GeoLocation> {
  if (!ip || PRIVATE_IP_PATTERN.test(ip)) {
    return { country: null, city: null };
  }
  try {
    const response = await fetch(`https://ipapi.co/${ip}/json/`, {
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return { country: null, city: null };
    const data: unknown = await response.json();
    const record = data as Record<string, unknown>;
    return {
      country: typeof record.country_name === "string" ? record.country_name : null,
      city: typeof record.city === "string" ? record.city : null,
    };
  } catch {
    return { country: null, city: null };
  }
}
