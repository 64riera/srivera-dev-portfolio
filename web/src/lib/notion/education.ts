import { queryDatabase } from "./client";
import { getRichText } from "./properties";
import type { Lang, EducationItem } from "@/data/content";

export async function fetchEducationItems(): Promise<Record<Lang, EducationItem[]>> {
  const databaseId = process.env.NOTION_EDUCATION_DATABASE_ID;
  if (!databaseId) throw new Error("NOTION_EDUCATION_DATABASE_ID is not set");

  const pages = await queryDatabase(databaseId, [{ property: "Order", direction: "ascending" }]);

  const build = (lang: Lang): EducationItem[] =>
    pages.map((page) => ({
      tag: getRichText(page, lang === "es" ? "Tag ES" : "Tag EN"),
      degree: getRichText(page, lang === "es" ? "Degree ES" : "Degree EN"),
      school: getRichText(page, "School"),
    }));

  return { es: build("es"), en: build("en") };
}
