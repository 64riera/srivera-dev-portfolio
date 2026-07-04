import type { PageObjectResponse } from "@notionhq/client";
import { getTitle, getRichText, getRichTextLines, getRichTextCsv, getNumber, getUrl, getFiles } from "./properties";

function page(properties: Record<string, unknown>): PageObjectResponse {
  return { id: "test-page", properties } as unknown as PageObjectResponse;
}

function titleProp(text: string) {
  return { type: "title", title: [{ plain_text: text }] };
}

function richTextProp(text: string) {
  return { type: "rich_text", rich_text: text ? [{ plain_text: text }] : [] };
}

function numberProp(value: number | null) {
  return { type: "number", number: value };
}

function urlProp(value: string | null) {
  return { type: "url", url: value };
}

function filesProp(files: Array<{ name: string; url: string; external?: boolean }>) {
  return {
    type: "files",
    files: files.map((file) =>
      file.external
        ? { name: file.name, type: "external", external: { url: file.url } }
        : { name: file.name, type: "file", file: { url: file.url, expiry_time: "" } },
    ),
  };
}

describe("getTitle", () => {
  it("joins the plain text of a title property", () => {
    expect(getTitle(page({ Key: titleProp("hero.badge") }), "Key")).toBe("hero.badge");
  });

  it("throws when the property is missing", () => {
    expect(() => getTitle(page({}), "Key")).toThrow('missing property "Key"');
  });

  it("throws when the property is the wrong type", () => {
    expect(() => getTitle(page({ Key: richTextProp("x") }), "Key")).toThrow("is not a title property");
  });
});

describe("getRichText", () => {
  it("joins the plain text of a rich_text property", () => {
    expect(getRichText(page({ Desc: richTextProp("Hola mundo") }), "Desc")).toBe("Hola mundo");
  });

  it("returns an empty string for a blank property", () => {
    expect(getRichText(page({ Award: richTextProp("") }), "Award")).toBe("");
  });
});

describe("getRichTextLines", () => {
  it("splits into trimmed, non-empty lines", () => {
    const text = "First bullet\n  Second bullet  \n\nThird bullet";
    expect(getRichTextLines(page({ Features: richTextProp(text) }), "Features")).toEqual([
      "First bullet",
      "Second bullet",
      "Third bullet",
    ]);
  });
});

describe("getRichTextCsv", () => {
  it("splits into trimmed, non-empty comma-separated items", () => {
    const text = "Next.js, React,  Node.js ,,Own API";
    expect(getRichTextCsv(page({ Tech: richTextProp(text) }), "Tech")).toEqual([
      "Next.js",
      "React",
      "Node.js",
      "Own API",
    ]);
  });
});

describe("getNumber", () => {
  it("reads a number property", () => {
    expect(getNumber(page({ Order: numberProp(3) }), "Order")).toBe(3);
  });

  it("defaults to 0 when left blank", () => {
    expect(getNumber(page({ Order: numberProp(null) }), "Order")).toBe(0);
  });
});

describe("getUrl", () => {
  it("reads a url property", () => {
    expect(getUrl(page({ Link: urlProp("https://example.com") }), "Link")).toBe("https://example.com");
  });

  it("returns null when left blank", () => {
    expect(getUrl(page({ Link: urlProp(null) }), "Link")).toBeNull();
  });
});

describe("getFiles", () => {
  it("reads internal and external files as plain name/url pairs", () => {
    const result = getFiles(
      page({
        Gallery: filesProp([
          { name: "dashboard.png", url: "https://s3.example.com/dashboard.png" },
          { name: "login.png", url: "https://cdn.example.com/login.png", external: true },
        ]),
      }),
      "Gallery",
    );

    expect(result).toEqual([
      { name: "dashboard.png", url: "https://s3.example.com/dashboard.png" },
      { name: "login.png", url: "https://cdn.example.com/login.png" },
    ]);
  });

  it("returns an empty array when no files are attached", () => {
    expect(getFiles(page({ Gallery: filesProp([]) }), "Gallery")).toEqual([]);
  });
});
