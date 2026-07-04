import type { PageObjectResponse } from "@notionhq/client";

export interface NotionFile {
  name: string;
  url: string;
}

function getProperty(page: PageObjectResponse, name: string) {
  const property = page.properties[name];
  if (!property) {
    throw new Error(`Notion page ${page.id} is missing property "${name}"`);
  }
  return property;
}

/** Reads a `title` property. Every Notion database has exactly one. */
export function getTitle(page: PageObjectResponse, name: string): string {
  const property = getProperty(page, name);
  if (property.type !== "title") {
    throw new Error(`Property "${name}" on page ${page.id} is not a title property`);
  }
  return property.title.map((item) => item.plain_text).join("");
}

/** Reads a `rich_text` property. Returns "" when left blank in Notion. */
export function getRichText(page: PageObjectResponse, name: string): string {
  const property = getProperty(page, name);
  if (property.type !== "rich_text") {
    throw new Error(`Property "${name}" on page ${page.id} is not a rich_text property`);
  }
  return property.rich_text.map((item) => item.plain_text).join("");
}

/** Splits a rich_text property into non-empty, trimmed lines (one bullet/tag/paragraph per line). */
export function getRichTextLines(page: PageObjectResponse, name: string): string[] {
  return getRichText(page, name)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/** Splits a rich_text property on commas into non-empty, trimmed items (e.g. a tech-tag list). */
export function getRichTextCsv(page: PageObjectResponse, name: string): string[] {
  return getRichText(page, name)
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

/** Reads a `number` property. Returns 0 when left blank, so unset Order still sorts deterministically. */
export function getNumber(page: PageObjectResponse, name: string): number {
  const property = getProperty(page, name);
  if (property.type !== "number") {
    throw new Error(`Property "${name}" on page ${page.id} is not a number property`);
  }
  return property.number ?? 0;
}

/** Reads a `url` property. Returns null when left blank. */
export function getUrl(page: PageObjectResponse, name: string): string | null {
  const property = getProperty(page, name);
  if (property.type !== "url") {
    throw new Error(`Property "${name}" on page ${page.id} is not a url property`);
  }
  return property.url;
}

/** Reads a `files` (Files & media) property as plain name/url pairs. */
export function getFiles(page: PageObjectResponse, name: string): NotionFile[] {
  const property = getProperty(page, name);
  if (property.type !== "files") {
    throw new Error(`Property "${name}" on page ${page.id} is not a files property`);
  }
  return property.files.map((file) => ({
    name: file.name,
    url: file.type === "file" ? file.file.url : file.external.url,
  }));
}
