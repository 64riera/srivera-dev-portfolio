import { queryDatabase } from "./client";
import { getTitle, getRichText } from "./properties";
import type {
  Lang,
  NavContent,
  HeroContent,
  StatsContent,
  AboutContent,
  ContactContent,
  FooterContent,
} from "@/data/content";

export interface SectionHeader {
  kicker: string;
  title: string;
}

export interface ProjectSectionHeader extends SectionHeader {
  backLabel: string;
  viewMore: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

/**
 * All the "singleton" (non-repeating) text fields, i.e. everything in
 * `PortfolioContent` except the `roles`/`items`/`groups` arrays that come
 * from their own Notion databases. The `*Header` fields are the section
 * headers for those repeating sections (e.g. `proj.kicker`/`proj.title`),
 * merged with their DB-sourced arrays by the orchestrator in `content.ts`.
 */
export interface SingletonSections {
  nav: NavContent;
  hero: HeroContent;
  stats: StatsContent;
  about: AboutContent;
  contact: ContactContent;
  footer: FooterContent;
  expHeader: SectionHeader;
  projHeader: ProjectSectionHeader;
  stackHeader: SectionHeader;
  eduHeader: SectionHeader;
}

interface Bilingual {
  es: string;
  en: string;
}

async function fetchSiteCopyBag(): Promise<Record<string, Bilingual>> {
  const databaseId = process.env.NOTION_SITE_COPY_DATABASE_ID;
  if (!databaseId) throw new Error("NOTION_SITE_COPY_DATABASE_ID is not set");

  const pages = await queryDatabase(databaseId);
  const bag: Record<string, Bilingual> = {};
  for (const page of pages) {
    const key = getTitle(page, "Key");
    bag[key] = { es: getRichText(page, "ES"), en: getRichText(page, "EN") };
  }
  return bag;
}

function get(bag: Record<string, Bilingual>, key: string, lang: Lang): string {
  const entry = bag[key];
  if (!entry) throw new Error(`Site Copy is missing key "${key}"`);
  return entry[lang];
}

function buildSections(bag: Record<string, Bilingual>, lang: Lang): SingletonSections {
  return {
    nav: {
      about: get(bag, "nav.about", lang),
      experience: get(bag, "nav.experience", lang),
      project: get(bag, "nav.project", lang),
      stack: get(bag, "nav.stack", lang),
      hire: get(bag, "nav.hire", lang),
    },
    hero: {
      badge: get(bag, "hero.badge", lang),
      greeting: get(bag, "hero.greeting", lang),
      role: get(bag, "hero.role", lang),
      sub: get(bag, "hero.sub", lang),
      typed: get(bag, "hero.typed", lang),
      cta1: get(bag, "hero.cta1", lang),
      cta2: get(bag, "hero.cta2", lang),
      loc: get(bag, "hero.loc", lang),
      remote: get(bag, "hero.remote", lang),
      chip: get(bag, "hero.chip", lang),
      floatChip: get(bag, "hero.floatChip", lang),
    },
    stats: {
      s1: get(bag, "stats.s1", lang),
      s2: get(bag, "stats.s2", lang),
      s3: get(bag, "stats.s3", lang),
      s4: get(bag, "stats.s4", lang),
    },
    about: {
      kicker: get(bag, "about.kicker", lang),
      title: get(bag, "about.title", lang),
      p1: get(bag, "about.p1", lang),
      p2: get(bag, "about.p2", lang),
      langLabel: get(bag, "about.langLabel", lang),
      esLvl: get(bag, "about.esLvl", lang),
      enLvl: get(bag, "about.enLvl", lang),
    },
    contact: {
      kicker: get(bag, "contact.kicker", lang),
      title: get(bag, "contact.title", lang),
      subtitle: get(bag, "contact.subtitle", lang),
      nameLabel: get(bag, "contact.nameLabel", lang),
      emailLabel: get(bag, "contact.emailLabel", lang),
      msgLabel: get(bag, "contact.msgLabel", lang),
      send: get(bag, "contact.send", lang),
      sentTitle: get(bag, "contact.sentTitle", lang),
      sentMsg: get(bag, "contact.sentMsg", lang),
    },
    footer: {
      built: get(bag, "footer.built", lang),
      top: get(bag, "footer.top", lang),
    },
    expHeader: {
      kicker: get(bag, "exp.kicker", lang),
      title: get(bag, "exp.title", lang),
    },
    projHeader: {
      kicker: get(bag, "proj.kicker", lang),
      title: get(bag, "proj.title", lang),
      backLabel: get(bag, "proj.backLabel", lang),
      viewMore: get(bag, "proj.viewMore", lang),
      closeLabel: get(bag, "proj.closeLabel", lang),
      prevLabel: get(bag, "proj.prevLabel", lang),
      nextLabel: get(bag, "proj.nextLabel", lang),
    },
    stackHeader: {
      kicker: get(bag, "stack.kicker", lang),
      title: get(bag, "stack.title", lang),
    },
    eduHeader: {
      kicker: get(bag, "edu.kicker", lang),
      title: get(bag, "edu.title", lang),
    },
  };
}

export async function fetchSiteCopy(): Promise<Record<Lang, SingletonSections>> {
  const bag = await fetchSiteCopyBag();
  return {
    es: buildSections(bag, "es"),
    en: buildSections(bag, "en"),
  };
}
