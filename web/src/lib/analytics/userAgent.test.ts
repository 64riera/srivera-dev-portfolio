import { parseUserAgent } from "./userAgent";

const SAFARI_MAC_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";

const IPHONE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

describe("parseUserAgent", () => {
  it("extracts browser, version and OS for a desktop user agent", () => {
    const result = parseUserAgent(SAFARI_MAC_UA);
    expect(result.browser).toBe("Safari");
    expect(result.os).toBe("macOS");
    expect(result.deviceType).toBe("desktop");
  });

  it("classifies a mobile user agent as such", () => {
    const result = parseUserAgent(IPHONE_UA);
    expect(result.deviceType).toBe("mobile");
    expect(result.os).toBe("iOS");
  });

  it("returns all nulls when there is no user agent", () => {
    expect(parseUserAgent(null)).toEqual({
      browser: null,
      browserVersion: null,
      os: null,
      deviceType: null,
    });
  });
});
