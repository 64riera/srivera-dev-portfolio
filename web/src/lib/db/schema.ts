import type { Client } from "@libsql/client";

export const SCHEMA_STATEMENTS: string[] = [
  `CREATE TABLE IF NOT EXISTS recruiter_links (
    code TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS visits (
    id TEXT PRIMARY KEY,
    visitor_uid TEXT NOT NULL,
    is_returning INTEGER NOT NULL DEFAULT 0,
    recruiter_code TEXT REFERENCES recruiter_links(code),
    started_at TEXT NOT NULL,
    last_seen_at TEXT NOT NULL,
    duration_seconds INTEGER NOT NULL DEFAULT 0,
    entry_path TEXT NOT NULL,
    landing_query TEXT,
    pageview_count INTEGER NOT NULL DEFAULT 1,
    max_scroll_percent INTEGER NOT NULL DEFAULT 0,
    referrer TEXT,
    language TEXT NOT NULL,
    timezone TEXT,
    user_agent TEXT,
    browser TEXT,
    browser_version TEXT,
    os TEXT,
    device_type TEXT,
    viewport_width INTEGER,
    viewport_height INTEGER,
    screen_width INTEGER,
    screen_height INTEGER,
    connection_type TEXT,
    ip_country TEXT,
    ip_city TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS section_views (
    visit_id TEXT NOT NULL REFERENCES visits(id),
    section TEXT NOT NULL,
    viewed_at TEXT NOT NULL,
    time_seconds INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (visit_id, section)
  )`,
  `CREATE TABLE IF NOT EXISTS page_views (
    visit_id TEXT NOT NULL REFERENCES visits(id),
    path TEXT NOT NULL,
    viewed_at TEXT NOT NULL
  )`,
];

export async function applySchema(db: Client): Promise<void> {
  for (const statement of SCHEMA_STATEMENTS) {
    await db.execute(statement);
  }
}
