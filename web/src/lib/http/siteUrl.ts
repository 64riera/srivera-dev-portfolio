/**
 * Next's standalone server binds to HOSTNAME (defaulting to the unroutable
 * "0.0.0.0") and, by default, does not trust the client's Host header when
 * resolving `request.url`/`request.nextUrl.origin` — so redirects built from
 * it can point browsers at "http://0.0.0.0:PORT", a different origin than
 * the one the visitor is actually on, silently dropping cookies. SITE_URL
 * lets a real deployment pin the actual public origin; falling back to the
 * request's own URL keeps `next dev` (where trustHostHeader isn't an issue)
 * working without any extra config.
 */
export function absoluteUrl(pathname: string, requestUrl: string): URL {
  const base = process.env.SITE_URL || requestUrl;
  return new URL(pathname, base);
}
