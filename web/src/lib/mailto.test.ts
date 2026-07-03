import { buildMailtoUrl } from "./mailto";

describe("buildMailtoUrl", () => {
  it("builds a mailto URL with an encoded subject and body", () => {
    const url = buildMailtoUrl(
      "sergio@example.com",
      "Jane Doe",
      "jane@example.com",
      "Hello there",
    );

    expect(url).toBe(
      "mailto:sergio@example.com?subject=Portfolio%20%E2%80%94%20Jane%20Doe&body=Hello%20there%0A%0A%E2%80%94%20Jane%20Doe%20(jane%40example.com)",
    );
  });

  it("encodes special characters and newlines in the message", () => {
    const url = buildMailtoUrl("to@example.com", "A&B", "a@b.com", "Line 1\nLine 2 & more");

    expect(url).toContain("subject=Portfolio%20%E2%80%94%20A%26B");
    expect(url).toContain("Line%201%0ALine%202%20%26%20more");
  });

  it("always starts with the recipient as a mailto scheme", () => {
    const url = buildMailtoUrl("recipient@example.com", "Name", "e@e.com", "msg");
    expect(url.startsWith("mailto:recipient@example.com?")).toBe(true);
  });
});
