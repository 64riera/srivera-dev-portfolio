import type { PageObjectResponse } from "@notionhq/client";
import { queryDatabase } from "./client";
import { getRichText, getRichTextLines, getRichTextCsv, getUrl, getFiles } from "./properties";
import { rehostNotionFile, rehostNotionFiles } from "./images";
import type { Lang, ProjectItem } from "@/data/content";

function altForThumbnail(lang: Lang, title: string): string {
  return lang === "es" ? `Captura de ${title}` : `${title} screenshot`;
}

function altForGalleryImage(lang: Lang, title: string, index: number): string {
  return lang === "es" ? `Captura de ${title} (${index + 1})` : `${title} screenshot (${index + 1})`;
}

async function buildProjectItemPair(page: PageObjectResponse): Promise<{
  es: ProjectItem;
  en: ProjectItem;
}> {
  const slug = getRichText(page, "Slug");
  const titleEs = getRichText(page, "Title ES");
  const titleEn = getRichText(page, "Title EN");
  const tech = getRichTextCsv(page, "Tech");
  const awardEs = getRichText(page, "Award ES") || undefined;
  const awardEn = getRichText(page, "Award EN") || undefined;
  const linkUrl = getUrl(page, "Link URL");
  const linkLabelEs = getRichText(page, "Link Label ES");
  const linkLabelEn = getRichText(page, "Link Label EN");

  const thumbnailFiles = getFiles(page, "Thumbnail");
  const galleryFiles = getFiles(page, "Gallery");

  const thumbnailUrl = thumbnailFiles[0] ? await rehostNotionFile(thumbnailFiles[0]) : undefined;
  const galleryUrls = galleryFiles.length > 0 ? await rehostNotionFiles(galleryFiles) : [];

  const build = (lang: Lang): ProjectItem => {
    const title = lang === "es" ? titleEs : titleEn;
    return {
      slug,
      title,
      desc: getRichText(page, lang === "es" ? "Desc ES" : "Desc EN"),
      tech,
      features: getRichTextLines(page, lang === "es" ? "Features ES" : "Features EN"),
      award: lang === "es" ? awardEs : awardEn,
      image: thumbnailUrl ? { src: thumbnailUrl, alt: altForThumbnail(lang, title) } : undefined,
      gallery:
        galleryUrls.length > 0
          ? galleryUrls.map((src, index) => ({ src, alt: altForGalleryImage(lang, title, index) }))
          : undefined,
      detail: getRichTextLines(page, lang === "es" ? "Detail ES" : "Detail EN"),
      link: linkUrl ? { href: linkUrl, label: lang === "es" ? linkLabelEs : linkLabelEn } : undefined,
    };
  };

  return { es: build("es"), en: build("en") };
}

export async function fetchProjects(): Promise<Record<Lang, ProjectItem[]>> {
  const databaseId = process.env.NOTION_PROJECTS_DATABASE_ID;
  if (!databaseId) throw new Error("NOTION_PROJECTS_DATABASE_ID is not set");

  const pages = await queryDatabase(databaseId, [{ property: "Order", direction: "ascending" }]);
  const items = await Promise.all(pages.map(buildProjectItemPair));

  return {
    es: items.map((item) => item.es),
    en: items.map((item) => item.en),
  };
}
