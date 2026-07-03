import type { Lang, PortfolioContent } from "./content.types";
import { contentEs } from "./content.es";
import { contentEn } from "./content.en";

export const content: Record<Lang, PortfolioContent> = {
  es: contentEs,
  en: contentEn,
};

export type { Lang, PortfolioContent } from "./content.types";
