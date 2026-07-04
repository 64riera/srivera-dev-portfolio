jest.mock("./client", () => ({ queryDatabase: jest.fn() }));

import { queryDatabase } from "./client";
import { fetchSiteCopy } from "./siteCopy";

const mockedQueryDatabase = queryDatabase as jest.Mock;

function page(key: string, es: string, en: string) {
  return {
    id: key,
    properties: {
      Key: { type: "title", title: [{ plain_text: key }] },
      ES: { type: "rich_text", rich_text: [{ plain_text: es }] },
      EN: { type: "rich_text", rich_text: [{ plain_text: en }] },
    },
  };
}

const KEYS = [
  ["nav.about", "Perfil", "About"],
  ["nav.experience", "Experiencia", "Experience"],
  ["nav.project", "Proyecto", "Project"],
  ["nav.stack", "Stack", "Stack"],
  ["nav.hire", "Contacto", "Contact"],
  ["hero.badge", "b-es", "b-en"],
  ["hero.greeting", "g-es", "g-en"],
  ["hero.role", "r-es", "r-en"],
  ["hero.sub", "s-es", "s-en"],
  ["hero.typed", "t-es", "t-en"],
  ["hero.cta1", "c1-es", "c1-en"],
  ["hero.cta2", "c2-es", "c2-en"],
  ["hero.loc", "l-es", "l-en"],
  ["hero.remote", "rm-es", "rm-en"],
  ["hero.chip", "ch-es", "ch-en"],
  ["hero.floatChip", "fc-es", "fc-en"],
  ["stats.s1", "1-es", "1-en"],
  ["stats.s2", "2-es", "2-en"],
  ["stats.s3", "3-es", "3-en"],
  ["stats.s4", "4-es", "4-en"],
  ["about.kicker", "k-es", "k-en"],
  ["about.title", "t-es", "t-en"],
  ["about.p1", "p1-es", "p1-en"],
  ["about.p2", "p2-es", "p2-en"],
  ["about.langLabel", "ll-es", "ll-en"],
  ["about.esLvl", "esl-es", "esl-en"],
  ["about.enLvl", "enl-es", "enl-en"],
  ["exp.kicker", "exp-k-es", "exp-k-en"],
  ["exp.title", "exp-t-es", "exp-t-en"],
  ["proj.kicker", "proj-k-es", "proj-k-en"],
  ["proj.title", "proj-t-es", "proj-t-en"],
  ["proj.backLabel", "back-es", "back-en"],
  ["proj.viewMore", "vm-es", "vm-en"],
  ["proj.closeLabel", "close-es", "close-en"],
  ["proj.prevLabel", "prev-es", "prev-en"],
  ["proj.nextLabel", "next-es", "next-en"],
  ["stack.kicker", "stack-k-es", "stack-k-en"],
  ["stack.title", "stack-t-es", "stack-t-en"],
  ["edu.kicker", "edu-k-es", "edu-k-en"],
  ["edu.title", "edu-t-es", "edu-t-en"],
  ["contact.kicker", "ck-es", "ck-en"],
  ["contact.title", "ct-es", "ct-en"],
  ["contact.subtitle", "cs-es", "cs-en"],
  ["contact.nameLabel", "cn-es", "cn-en"],
  ["contact.emailLabel", "ce-es", "ce-en"],
  ["contact.msgLabel", "cm-es", "cm-en"],
  ["contact.send", "csend-es", "csend-en"],
  ["contact.sentTitle", "cst-es", "cst-en"],
  ["contact.sentMsg", "csm-es", "csm-en"],
  ["footer.built", "fb-es", "fb-en"],
  ["footer.top", "ft-es", "ft-en"],
] as const;

describe("fetchSiteCopy", () => {
  afterEach(() => {
    delete process.env.NOTION_SITE_COPY_DATABASE_ID;
  });

  it("throws when the database id env var is missing", async () => {
    await expect(fetchSiteCopy()).rejects.toThrow("NOTION_SITE_COPY_DATABASE_ID");
  });

  it("maps every Site Copy row into both languages' full section shape", async () => {
    process.env.NOTION_SITE_COPY_DATABASE_ID = "db-id";
    mockedQueryDatabase.mockResolvedValue(KEYS.map(([key, es, en]) => page(key, es, en)));

    const result = await fetchSiteCopy();

    expect(result.es.nav.about).toBe("Perfil");
    expect(result.en.nav.about).toBe("About");
    expect(result.es.hero.floatChip).toBe("fc-es");
    expect(result.en.contact.sentMsg).toBe("csm-en");
    expect(result.es.expHeader).toEqual({ kicker: "exp-k-es", title: "exp-t-es" });
    expect(result.en.projHeader).toEqual({
      kicker: "proj-k-en",
      title: "proj-t-en",
      backLabel: "back-en",
      viewMore: "vm-en",
      closeLabel: "close-en",
      prevLabel: "prev-en",
      nextLabel: "next-en",
    });
    expect(result.es.stackHeader).toEqual({ kicker: "stack-k-es", title: "stack-t-es" });
    expect(result.en.eduHeader).toEqual({ kicker: "edu-k-en", title: "edu-t-en" });
  });

  it("throws when a required key is missing from the database", async () => {
    process.env.NOTION_SITE_COPY_DATABASE_ID = "db-id";
    mockedQueryDatabase.mockResolvedValue([]);

    await expect(fetchSiteCopy()).rejects.toThrow('Site Copy is missing key "nav.about"');
  });
});
