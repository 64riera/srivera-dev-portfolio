import type { Lang, PortfolioContent } from "./content.types";
import { fallbackContentEs } from "./fallbackContent.es";
import { fallbackContentEn } from "./fallbackContent.en";

/**
 * Static, committed copy of the site's content. Used as a seed for the
 * initial Notion migration (see scripts/seed-notion.ts) and as the safety
 * net `lib/notion/content.ts` falls back to whenever Notion is unreachable
 * or misconfigured, so the site never renders blank.
 */
export const fallbackContent: Record<Lang, PortfolioContent> = {
  es: fallbackContentEs,
  en: fallbackContentEn,
};
