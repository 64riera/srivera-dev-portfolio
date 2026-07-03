import type { Client } from "@libsql/client";
import { getDb } from "./client";

export interface RecruiterLinkStats {
  code: string;
  label: string;
  createdAt: string;
  visitCount: number;
  firstVisitAt: string | null;
  lastVisitAt: string | null;
  totalDurationSeconds: number;
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(new RegExp("[\\u0300-\\u036f]", "g"), "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 6);
}

async function codeExists(db: Client, code: string): Promise<boolean> {
  const result = await db.execute({
    sql: `SELECT 1 FROM recruiter_links WHERE code = ?`,
    args: [code],
  });
  return result.rows.length > 0;
}

async function generateUniqueCode(db: Client, label: string): Promise<string> {
  const base = slugify(label) || "recruiter";
  let candidate = base;
  let attempt = 0;
  while (await codeExists(db, candidate)) {
    attempt += 1;
    if (attempt > 10) {
      throw new Error("Could not generate a unique recruiter code");
    }
    candidate = `${base}-${randomSuffix()}`;
  }
  return candidate;
}

export async function createRecruiterLink(label: string): Promise<string> {
  const db = await getDb();
  const code = await generateUniqueCode(db, label);
  await db.execute({
    sql: `INSERT INTO recruiter_links (code, label, created_at) VALUES (?, ?, ?)`,
    args: [code, label, new Date().toISOString()],
  });
  return code;
}

export async function getRecruiterLink(
  code: string,
): Promise<{ code: string; label: string } | null> {
  const db = await getDb();
  const result = await db.execute({
    sql: `SELECT code, label FROM recruiter_links WHERE code = ?`,
    args: [code],
  });
  const row = result.rows[0];
  return row ? { code: String(row.code), label: String(row.label) } : null;
}

export async function listRecruiterLinksWithStats(): Promise<RecruiterLinkStats[]> {
  const db = await getDb();
  const result = await db.execute(`
    SELECT
      rl.code AS code,
      rl.label AS label,
      rl.created_at AS created_at,
      COUNT(v.id) AS visit_count,
      MIN(v.started_at) AS first_visit_at,
      MAX(v.last_seen_at) AS last_visit_at,
      COALESCE(SUM(v.duration_seconds), 0) AS total_duration_seconds
    FROM recruiter_links rl
    LEFT JOIN visits v ON v.recruiter_code = rl.code
    GROUP BY rl.code
    ORDER BY rl.created_at DESC
  `);
  return result.rows.map((row) => ({
    code: String(row.code),
    label: String(row.label),
    createdAt: String(row.created_at),
    visitCount: Number(row.visit_count),
    firstVisitAt: row.first_visit_at ? String(row.first_visit_at) : null,
    lastVisitAt: row.last_visit_at ? String(row.last_visit_at) : null,
    totalDurationSeconds: Number(row.total_duration_seconds),
  }));
}
