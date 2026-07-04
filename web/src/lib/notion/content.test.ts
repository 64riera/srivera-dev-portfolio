// Explicit factories (rather than bare `jest.mock(path)` automocking) avoid
// Jest having to load the real modules to infer their shape — "./projects"
// transitively pulls in @vercel/blob's ESM-only OIDC dependency, which Jest
// can't transform.
jest.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }));
jest.mock("./siteCopy", () => ({ fetchSiteCopy: jest.fn() }));
jest.mock("./projects", () => ({ fetchProjects: jest.fn() }));
jest.mock("./experience", () => ({ fetchExperienceRoles: jest.fn() }));
jest.mock("./stack", () => ({ fetchStackGroups: jest.fn() }));
jest.mock("./education", () => ({ fetchEducationItems: jest.fn() }));

import { fetchSiteCopy } from "./siteCopy";
import { fetchProjects } from "./projects";
import { fetchExperienceRoles } from "./experience";
import { fetchStackGroups } from "./stack";
import { fetchEducationItems } from "./education";
import { fallbackContent } from "@/data/fallbackContent";
import { getPortfolioContent } from "./content";

const mockedFetchSiteCopy = fetchSiteCopy as jest.Mock;
const mockedFetchProjects = fetchProjects as jest.Mock;
const mockedFetchExperienceRoles = fetchExperienceRoles as jest.Mock;
const mockedFetchStackGroups = fetchStackGroups as jest.Mock;
const mockedFetchEducationItems = fetchEducationItems as jest.Mock;

const siteCopyFixture = {
  es: {
    nav: { about: "Perfil", experience: "Experiencia", project: "Proyecto", stack: "Stack", hire: "Contacto" },
    hero: {
      badge: "b",
      greeting: "g",
      role: "r",
      sub: "s",
      typed: "t",
      cta1: "c1",
      cta2: "c2",
      loc: "l",
      remote: "rm",
      chip: "ch",
      floatChip: "fc",
    },
    stats: { s1: "1", s2: "2", s3: "3", s4: "4" },
    about: { kicker: "k", title: "t", p1: "p1", p2: "p2", langLabel: "ll", esLvl: "es", enLvl: "en" },
    contact: {
      kicker: "k",
      title: "t",
      subtitle: "sub",
      nameLabel: "n",
      emailLabel: "e",
      msgLabel: "m",
      send: "send",
      sentTitle: "st",
      sentMsg: "sm",
    },
    footer: { built: "built", top: "top" },
    expHeader: { kicker: "exp-k-es", title: "exp-t-es" },
    projHeader: {
      kicker: "proj-k-es",
      title: "proj-t-es",
      backLabel: "b",
      viewMore: "vm",
      closeLabel: "cl",
      prevLabel: "pl",
      nextLabel: "nl",
    },
    stackHeader: { kicker: "stack-k-es", title: "stack-t-es" },
    eduHeader: { kicker: "edu-k-es", title: "edu-t-es" },
  },
  en: {
    nav: { about: "About", experience: "Experience", project: "Project", stack: "Stack", hire: "Contact" },
    hero: {
      badge: "b",
      greeting: "g",
      role: "r",
      sub: "s",
      typed: "t",
      cta1: "c1",
      cta2: "c2",
      loc: "l",
      remote: "rm",
      chip: "ch",
      floatChip: "fc",
    },
    stats: { s1: "1", s2: "2", s3: "3", s4: "4" },
    about: { kicker: "k", title: "t", p1: "p1", p2: "p2", langLabel: "ll", esLvl: "es", enLvl: "en" },
    contact: {
      kicker: "k",
      title: "t",
      subtitle: "sub",
      nameLabel: "n",
      emailLabel: "e",
      msgLabel: "m",
      send: "send",
      sentTitle: "st",
      sentMsg: "sm",
    },
    footer: { built: "built", top: "top" },
    expHeader: { kicker: "exp-k-en", title: "exp-t-en" },
    projHeader: {
      kicker: "proj-k-en",
      title: "proj-t-en",
      backLabel: "b",
      viewMore: "vm",
      closeLabel: "cl",
      prevLabel: "pl",
      nextLabel: "nl",
    },
    stackHeader: { kicker: "stack-k-en", title: "stack-t-en" },
    eduHeader: { kicker: "edu-k-en", title: "edu-t-en" },
  },
};

function mockAllFetchersToSucceed() {
  mockedFetchSiteCopy.mockResolvedValue(siteCopyFixture);
  mockedFetchProjects.mockResolvedValue({ es: [{ slug: "x" }], en: [{ slug: "x" }] });
  mockedFetchExperienceRoles.mockResolvedValue({ es: [{ period: "es-period" }], en: [{ period: "en-period" }] });
  mockedFetchStackGroups.mockResolvedValue({ es: [{ name: "es-group", items: [] }], en: [{ name: "en-group", items: [] }] });
  mockedFetchEducationItems.mockResolvedValue({ es: [{ tag: "es-edu" }], en: [{ tag: "en-edu" }] });
}

describe("getPortfolioContent", () => {
  it("assembles content from Notion when every fetch succeeds", async () => {
    mockAllFetchersToSucceed();

    const content = await getPortfolioContent();

    expect(content.es.exp.kicker).toBe("exp-k-es");
    expect(content.es.exp.roles).toEqual([{ period: "es-period" }]);
    expect(content.en.proj.title).toBe("proj-t-en");
    expect(content.en.proj.items).toEqual([{ slug: "x" }]);
    expect(content.es.stack.groups).toEqual([{ name: "es-group", items: [] }]);
    expect(content.en.edu.items).toEqual([{ tag: "en-edu" }]);
  });

  it("falls back to the static seed content when a Notion fetch fails", async () => {
    mockAllFetchersToSucceed();
    mockedFetchSiteCopy.mockRejectedValue(new Error("Notion is unreachable"));
    jest.spyOn(console, "error").mockImplementation(() => {});

    const content = await getPortfolioContent();

    expect(content).toBe(fallbackContent);
  });
});
