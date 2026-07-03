import { extractClientIp, lookupGeoLocation } from "./geoip";

describe("extractClientIp", () => {
  it("uses the first entry of x-forwarded-for", () => {
    const headers = new Headers({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" });
    expect(extractClientIp(headers)).toBe("203.0.113.5");
  });

  it("falls back to x-real-ip", () => {
    const headers = new Headers({ "x-real-ip": "203.0.113.9" });
    expect(extractClientIp(headers)).toBe("203.0.113.9");
  });

  it("returns null when neither header is present", () => {
    expect(extractClientIp(new Headers())).toBeNull();
  });
});

describe("lookupGeoLocation", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("skips the lookup for private/local IPs without calling fetch", async () => {
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;

    expect(await lookupGeoLocation("127.0.0.1")).toEqual({ country: null, city: null });
    expect(await lookupGeoLocation("192.168.1.5")).toEqual({ country: null, city: null });
    expect(await lookupGeoLocation(null)).toEqual({ country: null, city: null });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns country/city for a successful lookup", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ country_name: "Mexico", city: "CDMX" }),
    }) as unknown as typeof fetch;

    expect(await lookupGeoLocation("203.0.113.5")).toEqual({
      country: "Mexico",
      city: "CDMX",
    });
  });

  it("degrades to nulls when the lookup fails", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("network down"));

    expect(await lookupGeoLocation("203.0.113.5")).toEqual({ country: null, city: null });
  });

  it("degrades to nulls on a non-ok response", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch;

    expect(await lookupGeoLocation("203.0.113.5")).toEqual({ country: null, city: null });
  });
});
