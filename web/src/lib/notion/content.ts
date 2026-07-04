import { unstable_cache } from "next/cache";
import type { Lang, PortfolioContent } from "@/data/content";
import { fallbackContent } from "@/data/fallbackContent";
import { fetchSiteCopy } from "./siteCopy";
import { fetchProjects } from "./projects";
import { fetchExperienceRoles } from "./experience";
import { fetchStackGroups } from "./stack";
import { fetchEducationItems } from "./education";

const REVALIDATE_SECONDS = 15 * 60;
export const PORTFOLIO_CONTENT_TAG = "portfolio-content";

async function assemblePortfolioContent(): Promise<Record<Lang, PortfolioContent>> {
  const [siteCopy, projects, experienceRoles, stackGroups, educationItems] = await Promise.all([
    fetchSiteCopy(),
    fetchProjects(),
    fetchExperienceRoles(),
    fetchStackGroups(),
    fetchEducationItems(),
  ]);

  const build = (lang: Lang): PortfolioContent => {
    const copy = siteCopy[lang];
    return {
      nav: copy.nav,
      hero: copy.hero,
      stats: copy.stats,
      about: copy.about,
      contact: copy.contact,
      footer: copy.footer,
      exp: { ...copy.expHeader, roles: experienceRoles[lang] },
      proj: { ...copy.projHeader, items: projects[lang] },
      stack: { ...copy.stackHeader, groups: stackGroups[lang] },
      edu: { ...copy.eduHeader, items: educationItems[lang] },
    };
  };

  return { es: build("es"), en: build("en") };
}

const getCachedPortfolioContent = unstable_cache(assemblePortfolioContent, ["portfolio-content"], {
  revalidate: REVALIDATE_SECONDS,
  tags: [PORTFOLIO_CONTENT_TAG],
});

/**
 * Resolves the site's full bilingual content from Notion, cached for
 * `REVALIDATE_SECONDS` and refreshable on demand via
 * `revalidateTag(PORTFOLIO_CONTENT_TAG)`. Never throws: if Notion is
 * unreachable or misconfigured (missing env vars, bad token, rate limit),
 * logs the failure and serves the committed `fallbackContent` seed instead,
 * so the site never renders blank because of a CMS outage.
 */
export async function getPortfolioContent(): Promise<Record<Lang, PortfolioContent>> {
  try {
    return await getCachedPortfolioContent();
  } catch (error) {
    console.error("Failed to load portfolio content from Notion, using fallback content.", error);
    return fallbackContent;
  }
}
