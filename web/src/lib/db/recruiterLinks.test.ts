import { __resetDbForTests } from "./client";
import {
  createRecruiterLink,
  getRecruiterLink,
  listRecruiterLinksWithStats,
} from "./recruiterLinks";
import { createVisit } from "./visits";
import type { CreateVisitInput } from "./visits";

beforeEach(() => {
  __resetDbForTests();
});

const baseInput: CreateVisitInput = {
  visitorUid: "uid-1",
  isReturning: false,
  recruiterCode: null,
  entryPath: "/",
  landingQuery: null,
  referrer: null,
  language: "es",
  timezone: null,
  userAgent: null,
  browser: null,
  browserVersion: null,
  os: null,
  deviceType: null,
  viewportWidth: null,
  viewportHeight: null,
  screenWidth: null,
  screenHeight: null,
  connectionType: null,
  ipCountry: null,
  ipCity: null,
};

describe("createRecruiterLink", () => {
  it("slugifies the label into a code", async () => {
    const code = await createRecruiterLink("Reclutador de Google");
    expect(code).toBe("reclutador-de-google");
  });

  it("appends a random suffix when the slug already exists", async () => {
    const first = await createRecruiterLink("Reclutador de Google");
    const second = await createRecruiterLink("Reclutador de Google");
    expect(first).toBe("reclutador-de-google");
    expect(second).not.toBe(first);
    expect(second.startsWith("reclutador-de-google-")).toBe(true);
  });

  it("falls back to 'recruiter' when the label has no alphanumeric characters", async () => {
    const code = await createRecruiterLink("!!!");
    expect(code).toBe("recruiter");
  });
});

describe("getRecruiterLink", () => {
  it("returns null for an unknown code", async () => {
    expect(await getRecruiterLink("does-not-exist")).toBeNull();
  });

  it("returns the link for a known code", async () => {
    const code = await createRecruiterLink("Reclutador de Meta");
    expect(await getRecruiterLink(code)).toEqual({ code, label: "Reclutador de Meta" });
  });
});

describe("listRecruiterLinksWithStats", () => {
  it("reports zero visits for a link nobody has opened", async () => {
    await createRecruiterLink("Sin visitas");
    const [link] = await listRecruiterLinksWithStats();
    expect(link.visitCount).toBe(0);
    expect(link.firstVisitAt).toBeNull();
    expect(link.totalDurationSeconds).toBe(0);
  });

  it("aggregates visit count and total duration for a visited link", async () => {
    const code = await createRecruiterLink("Reclutador visitado");
    await createVisit({ ...baseInput, recruiterCode: code });
    await createVisit({ ...baseInput, recruiterCode: code });

    const [link] = await listRecruiterLinksWithStats();
    expect(link.code).toBe(code);
    expect(link.visitCount).toBe(2);
  });
});
