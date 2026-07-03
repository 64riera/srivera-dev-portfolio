import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { createClient, type Client } from "@libsql/client";
import { applySchema } from "./schema";

// Without real Turso credentials, Next.js compiles each route into its own
// bundle with its own module instance, so a plain `:memory:` DB would not be
// shared across routes outside of tests. A local file keeps local dev/no-Turso
// deployments consistent; Jest gets true `:memory:` isolation per test file.
const DEFAULT_LOCAL_DB_URL = "file:./.data/analytics.db";

function resolveDatabaseUrl(): string {
  if (process.env.TURSO_DATABASE_URL) return process.env.TURSO_DATABASE_URL;
  return process.env.NODE_ENV === "test" ? ":memory:" : DEFAULT_LOCAL_DB_URL;
}

async function ensureLocalDirectory(url: string): Promise<void> {
  if (!url.startsWith("file:")) return;
  await mkdir(dirname(url.slice("file:".length)), { recursive: true });
}

async function initClient(): Promise<Client> {
  const url = resolveDatabaseUrl();
  await ensureLocalDirectory(url);
  const authToken = process.env.TURSO_AUTH_TOKEN;
  const client = authToken ? createClient({ url, authToken }) : createClient({ url });
  await applySchema(client);
  return client;
}

let clientPromise: Promise<Client> | null = null;

export function getDb(): Promise<Client> {
  if (!clientPromise) {
    clientPromise = initClient();
  }
  return clientPromise;
}

/** Test-only: forces the next getDb() call to create a fresh client (fresh :memory: DB). */
export function __resetDbForTests(): void {
  clientPromise = null;
}
