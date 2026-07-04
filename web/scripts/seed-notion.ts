/**
 * One-time migration: populates the 5 Notion databases (Site Copy, Projects,
 * Experience Roles, Stack Groups, Education Items) from the committed
 * fallback content, so you don't have to retype the site's existing copy by
 * hand. Run once, manually, after creating the databases and sharing them
 * with your Notion integration:
 *
 *   npx tsx scripts/seed-notion.ts
 *
 * Project thumbnails/galleries are seeded as *external* file references
 * pointing at the site's current, already-deployed images (SITE_URL + the
 * image's path) — Notion can't accept a local file path directly. Replace
 * them with real uploads in the Notion UI afterwards if you want the images
 * to live in Notion going forward.
 */
import { config } from "dotenv";

config({ path: ".env.local" });
config();

import { createPage } from "../src/lib/notion/client";
import { fallbackContentEs } from "../src/data/fallbackContent.es";
import { fallbackContentEn } from "../src/data/fallbackContent.en";
import type { ProjectItem } from "../src/data/content.types";

const SITE_URL = process.env.SITE_URL || "https://portfolio.srivera.xyz";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

function richText(value: string) {
  return { rich_text: [{ text: { content: value } }] };
}

function title(value: string) {
  return { title: [{ text: { content: value } }] };
}

async function seedSiteCopy(): Promise<void> {
  const databaseId = requiredEnv("NOTION_SITE_COPY_DATABASE_ID");
  const es = fallbackContentEs;
  const en = fallbackContentEn;

  const entries: Array<{ key: string; section: string; es: string; en: string }> = [
    { key: "nav.about", section: "nav", es: es.nav.about, en: en.nav.about },
    { key: "nav.experience", section: "nav", es: es.nav.experience, en: en.nav.experience },
    { key: "nav.project", section: "nav", es: es.nav.project, en: en.nav.project },
    { key: "nav.stack", section: "nav", es: es.nav.stack, en: en.nav.stack },
    { key: "nav.hire", section: "nav", es: es.nav.hire, en: en.nav.hire },

    { key: "hero.badge", section: "hero", es: es.hero.badge, en: en.hero.badge },
    { key: "hero.greeting", section: "hero", es: es.hero.greeting, en: en.hero.greeting },
    { key: "hero.role", section: "hero", es: es.hero.role, en: en.hero.role },
    { key: "hero.sub", section: "hero", es: es.hero.sub, en: en.hero.sub },
    { key: "hero.typed", section: "hero", es: es.hero.typed, en: en.hero.typed },
    { key: "hero.cta1", section: "hero", es: es.hero.cta1, en: en.hero.cta1 },
    { key: "hero.cta2", section: "hero", es: es.hero.cta2, en: en.hero.cta2 },
    { key: "hero.loc", section: "hero", es: es.hero.loc, en: en.hero.loc },
    { key: "hero.remote", section: "hero", es: es.hero.remote, en: en.hero.remote },
    { key: "hero.chip", section: "hero", es: es.hero.chip, en: en.hero.chip },
    { key: "hero.floatChip", section: "hero", es: es.hero.floatChip, en: en.hero.floatChip },

    { key: "stats.s1", section: "stats", es: es.stats.s1, en: en.stats.s1 },
    { key: "stats.s2", section: "stats", es: es.stats.s2, en: en.stats.s2 },
    { key: "stats.s3", section: "stats", es: es.stats.s3, en: en.stats.s3 },
    { key: "stats.s4", section: "stats", es: es.stats.s4, en: en.stats.s4 },

    { key: "about.kicker", section: "about", es: es.about.kicker, en: en.about.kicker },
    { key: "about.title", section: "about", es: es.about.title, en: en.about.title },
    { key: "about.p1", section: "about", es: es.about.p1, en: en.about.p1 },
    { key: "about.p2", section: "about", es: es.about.p2, en: en.about.p2 },
    { key: "about.langLabel", section: "about", es: es.about.langLabel, en: en.about.langLabel },
    { key: "about.esLvl", section: "about", es: es.about.esLvl, en: en.about.esLvl },
    { key: "about.enLvl", section: "about", es: es.about.enLvl, en: en.about.enLvl },

    { key: "exp.kicker", section: "exp", es: es.exp.kicker, en: en.exp.kicker },
    { key: "exp.title", section: "exp", es: es.exp.title, en: en.exp.title },

    { key: "proj.kicker", section: "proj", es: es.proj.kicker, en: en.proj.kicker },
    { key: "proj.title", section: "proj", es: es.proj.title, en: en.proj.title },
    { key: "proj.backLabel", section: "proj", es: es.proj.backLabel, en: en.proj.backLabel },
    { key: "proj.viewMore", section: "proj", es: es.proj.viewMore, en: en.proj.viewMore },
    { key: "proj.closeLabel", section: "proj", es: es.proj.closeLabel, en: en.proj.closeLabel },
    { key: "proj.prevLabel", section: "proj", es: es.proj.prevLabel, en: en.proj.prevLabel },
    { key: "proj.nextLabel", section: "proj", es: es.proj.nextLabel, en: en.proj.nextLabel },

    { key: "stack.kicker", section: "stack", es: es.stack.kicker, en: en.stack.kicker },
    { key: "stack.title", section: "stack", es: es.stack.title, en: en.stack.title },

    { key: "edu.kicker", section: "edu", es: es.edu.kicker, en: en.edu.kicker },
    { key: "edu.title", section: "edu", es: es.edu.title, en: en.edu.title },

    { key: "contact.kicker", section: "contact", es: es.contact.kicker, en: en.contact.kicker },
    { key: "contact.title", section: "contact", es: es.contact.title, en: en.contact.title },
    { key: "contact.subtitle", section: "contact", es: es.contact.subtitle, en: en.contact.subtitle },
    { key: "contact.nameLabel", section: "contact", es: es.contact.nameLabel, en: en.contact.nameLabel },
    { key: "contact.emailLabel", section: "contact", es: es.contact.emailLabel, en: en.contact.emailLabel },
    { key: "contact.msgLabel", section: "contact", es: es.contact.msgLabel, en: en.contact.msgLabel },
    { key: "contact.send", section: "contact", es: es.contact.send, en: en.contact.send },
    { key: "contact.sentTitle", section: "contact", es: es.contact.sentTitle, en: en.contact.sentTitle },
    { key: "contact.sentMsg", section: "contact", es: es.contact.sentMsg, en: en.contact.sentMsg },

    { key: "footer.built", section: "footer", es: es.footer.built, en: en.footer.built },
    { key: "footer.top", section: "footer", es: es.footer.top, en: en.footer.top },
  ];

  for (const entry of entries) {
    await createPage(databaseId, {
      Key: title(entry.key),
      Section: { select: { name: entry.section } },
      ES: richText(entry.es),
      EN: richText(entry.en),
    });
  }
  console.log(`Site Copy: seeded ${entries.length} rows.`);
}

async function seedExperience(): Promise<void> {
  const databaseId = requiredEnv("NOTION_EXPERIENCE_DATABASE_ID");
  const roles = fallbackContentEs.exp.roles;

  for (let i = 0; i < roles.length; i++) {
    const roleEs = fallbackContentEs.exp.roles[i];
    const roleEn = fallbackContentEn.exp.roles[i];
    await createPage(databaseId, {
      Period: title(roleEs.period),
      Order: { number: i },
      Company: richText(roleEs.company),
      "Tag ES": richText(roleEs.tag),
      "Tag EN": richText(roleEn.tag),
      "Role ES": richText(roleEs.role),
      "Role EN": richText(roleEn.role),
      "Bullets ES": richText(roleEs.bullets.join("\n")),
      "Bullets EN": richText(roleEn.bullets.join("\n")),
    });
  }
  console.log(`Experience Roles: seeded ${roles.length} rows.`);
}

async function seedStack(): Promise<void> {
  const databaseId = requiredEnv("NOTION_STACK_DATABASE_ID");
  const groups = fallbackContentEs.stack.groups;

  for (let i = 0; i < groups.length; i++) {
    const groupEs = fallbackContentEs.stack.groups[i];
    const groupEn = fallbackContentEn.stack.groups[i];
    await createPage(databaseId, {
      "Name ES": title(groupEs.name),
      "Name EN": richText(groupEn.name),
      Order: { number: i },
      "Items ES": richText(groupEs.items.join(", ")),
      "Items EN": richText(groupEn.items.join(", ")),
    });
  }
  console.log(`Stack Groups: seeded ${groups.length} rows.`);
}

async function seedEducation(): Promise<void> {
  const databaseId = requiredEnv("NOTION_EDUCATION_DATABASE_ID");
  const items = fallbackContentEs.edu.items;

  for (let i = 0; i < items.length; i++) {
    const itemEs = fallbackContentEs.edu.items[i];
    const itemEn = fallbackContentEn.edu.items[i];
    await createPage(databaseId, {
      "Tag ES": title(itemEs.tag),
      "Tag EN": richText(itemEn.tag),
      Order: { number: i },
      "Degree ES": richText(itemEs.degree),
      "Degree EN": richText(itemEn.degree),
      School: richText(itemEs.school),
    });
  }
  console.log(`Education Items: seeded ${items.length} rows.`);
}

function externalFiles(images: ProjectItem["gallery"]) {
  if (!images || images.length === 0) return { files: [] };
  return {
    files: images.map((image) => ({
      name: image.src.split("/").pop() ?? "image.png",
      external: { url: `${SITE_URL}${image.src}` },
    })),
  };
}

async function seedProjects(): Promise<void> {
  const databaseId = requiredEnv("NOTION_PROJECTS_DATABASE_ID");
  const items = fallbackContentEs.proj.items;

  for (let i = 0; i < items.length; i++) {
    const itemEs = fallbackContentEs.proj.items[i];
    const itemEn = fallbackContentEn.proj.items[i];
    await createPage(databaseId, {
      Title: title(itemEs.title),
      Slug: richText(itemEs.slug),
      Order: { number: i },
      "Title ES": richText(itemEs.title),
      "Title EN": richText(itemEn.title),
      "Desc ES": richText(itemEs.desc),
      "Desc EN": richText(itemEn.desc),
      Tech: richText(itemEs.tech.join(", ")),
      "Features ES": richText(itemEs.features.join("\n")),
      "Features EN": richText(itemEn.features.join("\n")),
      "Award ES": richText(itemEs.award ?? ""),
      "Award EN": richText(itemEn.award ?? ""),
      "Detail ES": richText((itemEs.detail ?? []).join("\n")),
      "Detail EN": richText((itemEn.detail ?? []).join("\n")),
      "Link URL": { url: itemEs.link?.href ?? null },
      "Link Label ES": richText(itemEs.link?.label ?? ""),
      "Link Label EN": richText(itemEn.link?.label ?? ""),
      Thumbnail: itemEs.image
        ? externalFiles([itemEs.image])
        : { files: [] },
      Gallery: externalFiles(itemEs.gallery),
    });
  }
  console.log(`Projects: seeded ${items.length} rows.`);
}

async function main(): Promise<void> {
  await seedSiteCopy();
  await seedExperience();
  await seedStack();
  await seedEducation();
  await seedProjects();
  console.log("Done.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
