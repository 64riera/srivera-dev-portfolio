/**
 * @jest-environment node
 */
import { absoluteUrl } from "./siteUrl";

const ORIGINAL_ENV = process.env;

afterEach(() => {
  process.env = ORIGINAL_ENV;
});

describe("absoluteUrl", () => {
  it("resolves against the request URL when SITE_URL is not configured", () => {
    process.env = { ...ORIGINAL_ENV, SITE_URL: undefined };
    const url = absoluteUrl("/dashboard/login", "http://0.0.0.0:3100/dashboard");
    expect(url.toString()).toBe("http://0.0.0.0:3100/dashboard/login");
  });

  it("prefers SITE_URL over the request URL's origin", () => {
    process.env = { ...ORIGINAL_ENV, SITE_URL: "https://sriveraportfolio.dev" };
    const url = absoluteUrl("/", "http://0.0.0.0:3100/r/some-code");
    expect(url.toString()).toBe("https://sriveraportfolio.dev/");
  });
});
