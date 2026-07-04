import { createHash } from "node:crypto";
import { put } from "@vercel/blob";
import type { NotionFile } from "./properties";

function extensionFromUrl(url: string): string {
  const path = url.split("?")[0];
  const match = /\.([a-zA-Z0-9]+)$/.exec(path);
  return match ? match[1].toLowerCase() : "png";
}

// Notion's file URLs are signed and expire (~1h), but the path segment before
// the query string identifies the underlying attachment and stays stable
// across re-fetches of the same file. Hashing that (rather than the
// user-supplied file name, which can collide across projects, e.g. two
// projects both having a "dashboard.png") gives every distinct Notion file a
// deterministic Blob pathname, so re-syncing the same file overwrites the
// same blob instead of accumulating duplicates.
function stableBlobPathname(file: NotionFile): string {
  const stableKey = file.url.split("?")[0];
  const hash = createHash("sha256").update(stableKey).digest("hex").slice(0, 24);
  return `notion-images/${hash}.${extensionFromUrl(file.url)}`;
}

/**
 * Downloads a Notion-hosted file and re-uploads it to Vercel Blob under a
 * stable pathname, returning a public URL that never expires (unlike
 * Notion's signed file URLs) and that `next/image` can optimize.
 */
export async function rehostNotionFile(file: NotionFile): Promise<string> {
  const response = await fetch(file.url);
  if (!response.ok) {
    throw new Error(`Failed to download Notion file "${file.name}": ${response.status}`);
  }
  const body = await response.arrayBuffer();

  const blob = await put(stableBlobPathname(file), Buffer.from(body), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: response.headers.get("content-type") ?? undefined,
  });

  return blob.url;
}

export function rehostNotionFiles(files: NotionFile[]): Promise<string[]> {
  return Promise.all(files.map(rehostNotionFile));
}
