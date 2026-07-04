import { queryDatabase } from "./client";
import { getRichText, getRichTextLines } from "./properties";
import type { Lang, ExperienceRole } from "@/data/content";

export async function fetchExperienceRoles(): Promise<Record<Lang, ExperienceRole[]>> {
  const databaseId = process.env.NOTION_EXPERIENCE_DATABASE_ID;
  if (!databaseId) throw new Error("NOTION_EXPERIENCE_DATABASE_ID is not set");

  const pages = await queryDatabase(databaseId, [{ property: "Order", direction: "ascending" }]);

  const build = (lang: Lang): ExperienceRole[] =>
    pages.map((page) => ({
      period: getRichText(page, "Period"),
      tag: getRichText(page, lang === "es" ? "Tag ES" : "Tag EN"),
      role: getRichText(page, lang === "es" ? "Role ES" : "Role EN"),
      company: getRichText(page, "Company"),
      bullets: getRichTextLines(page, lang === "es" ? "Bullets ES" : "Bullets EN"),
    }));

  return { es: build("es"), en: build("en") };
}
