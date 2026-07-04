import { Client, isFullDatabase, isFullPage } from "@notionhq/client";
import type { PageObjectResponse } from "@notionhq/client";

let clientSingleton: Client | null = null;

function getNotionClient(): Client {
  if (!clientSingleton) {
    const apiKey = process.env.NOTION_API_KEY;
    if (!apiKey) {
      throw new Error("NOTION_API_KEY is not set");
    }
    clientSingleton = new Client({ auth: apiKey });
  }
  return clientSingleton;
}

// A database created through the API/UI has exactly one data source; the
// modern Notion API queries data sources rather than databases directly, so
// every database id we're given needs to be resolved to its data source id
// once. Cached per process since this mapping never changes at runtime.
const dataSourceIdCache = new Map<string, string>();

async function getDataSourceId(databaseId: string): Promise<string> {
  const cached = dataSourceIdCache.get(databaseId);
  if (cached) return cached;

  const client = getNotionClient();
  const database = await client.databases.retrieve({ database_id: databaseId });
  if (!isFullDatabase(database) || database.data_sources.length === 0) {
    throw new Error(`Notion database ${databaseId} has no queryable data source`);
  }

  const dataSourceId = database.data_sources[0].id;
  dataSourceIdCache.set(databaseId, dataSourceId);
  return dataSourceId;
}

export interface QuerySort {
  property: string;
  direction: "ascending" | "descending";
}

/** Queries every page of a Notion database, following pagination, sorted as requested. */
export async function queryDatabase(
  databaseId: string,
  sorts?: QuerySort[],
): Promise<PageObjectResponse[]> {
  const client = getNotionClient();
  const dataSourceId = await getDataSourceId(databaseId);
  const pages: PageObjectResponse[] = [];
  let cursor: string | undefined;

  do {
    const response = await client.dataSources.query({
      data_source_id: dataSourceId,
      sorts,
      start_cursor: cursor,
    });
    pages.push(...response.results.filter(isFullPage));
    cursor = response.next_cursor ?? undefined;
  } while (cursor);

  return pages;
}

/** Exposed for the one-time seed script, which creates pages under a database's data source. */
export async function createPage(
  databaseId: string,
  properties: Parameters<Client["pages"]["create"]>[0]["properties"],
): Promise<void> {
  const client = getNotionClient();
  const dataSourceId = await getDataSourceId(databaseId);
  await client.pages.create({
    parent: { type: "data_source_id", data_source_id: dataSourceId },
    properties,
  });
}

export function __resetNotionClientForTests(): void {
  clientSingleton = null;
  dataSourceIdCache.clear();
}
