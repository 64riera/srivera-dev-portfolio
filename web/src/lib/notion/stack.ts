import { queryDatabase } from "./client";
import { getRichText, getRichTextCsv } from "./properties";
import type { Lang, StackGroup } from "@/data/content";

export async function fetchStackGroups(): Promise<Record<Lang, StackGroup[]>> {
  const databaseId = process.env.NOTION_STACK_DATABASE_ID;
  if (!databaseId) throw new Error("NOTION_STACK_DATABASE_ID is not set");

  const pages = await queryDatabase(databaseId, [{ property: "Order", direction: "ascending" }]);

  const build = (lang: Lang): StackGroup[] =>
    pages.map((page) => ({
      name: getRichText(page, lang === "es" ? "Name ES" : "Name EN"),
      items: getRichTextCsv(page, lang === "es" ? "Items ES" : "Items EN"),
    }));

  return { es: build("es"), en: build("en") };
}
