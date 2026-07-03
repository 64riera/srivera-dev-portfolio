import { getCookie, setCookie, generateId } from "./clientCookies";

describe("getCookie / setCookie", () => {
  afterEach(() => {
    document.cookie = "sr_test=; path=/; max-age=0";
  });

  it("returns null for a cookie that isn't set", () => {
    expect(getCookie("sr_test")).toBeNull();
  });

  it("round-trips a value written with setCookie", () => {
    setCookie("sr_test", "hello world", 60);
    expect(getCookie("sr_test")).toBe("hello world");
  });
});

describe("generateId", () => {
  it("generates non-empty, distinct ids", () => {
    const a = generateId();
    const b = generateId();
    expect(a).toBeTruthy();
    expect(a).not.toBe(b);
  });
});
