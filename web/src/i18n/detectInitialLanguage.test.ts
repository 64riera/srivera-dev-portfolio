import { detectInitialLanguage } from "./detectInitialLanguage";

describe("detectInitialLanguage", () => {
  it.each([
    ["es", "es"],
    ["es-MX", "es"],
    ["ES-ES", "es"],
    ["en", "en"],
    ["en-US", "en"],
    ["en-GB", "en"],
    ["fr-FR", "en"],
    ["pt-BR", "en"],
  ] as const)("maps navigator.language %s to %s", (navigatorLanguage, expected) => {
    expect(detectInitialLanguage(navigatorLanguage)).toBe(expected);
  });

  it("falls back to english when navigator.language is undefined", () => {
    expect(detectInitialLanguage(undefined)).toBe("en");
  });
});
