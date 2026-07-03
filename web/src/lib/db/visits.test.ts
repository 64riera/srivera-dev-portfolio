import { __resetDbForTests } from "./client";
import {
  createVisit,
  touchVisit,
  recordSectionViews,
  recordPageViews,
  getVisitSummary,
  getBreakdown,
  getVisitsByRecruiterCode,
  type CreateVisitInput,
} from "./visits";
import { createRecruiterLink } from "./recruiterLinks";

const baseInput: CreateVisitInput = {
  visitorUid: "uid-1",
  isReturning: false,
  recruiterCode: null,
  entryPath: "/",
  landingQuery: null,
  referrer: null,
  language: "es",
  timezone: "America/Mexico_City",
  userAgent: "test-agent",
  browser: "Chrome",
  browserVersion: "120",
  os: "macOS",
  deviceType: "desktop",
  viewportWidth: 1440,
  viewportHeight: 900,
  screenWidth: 1440,
  screenHeight: 900,
  connectionType: "4g",
  ipCountry: "Mexico",
  ipCity: "CDMX",
};

beforeEach(() => {
  __resetDbForTests();
});

describe("createVisit", () => {
  it("creates a visit and returns a unique id", async () => {
    const idA = await createVisit(baseInput);
    const idB = await createVisit(baseInput);
    expect(idA).toBeTruthy();
    expect(idA).not.toBe(idB);
  });
});

describe("touchVisit", () => {
  it("updates duration, scroll and pageview count without regressing on lower values", async () => {
    const visitId = await createVisit(baseInput);

    await touchVisit({
      visitId,
      durationSeconds: 30,
      maxScrollPercent: 40,
      additionalPageViews: 1,
    });
    await touchVisit({
      visitId,
      durationSeconds: 20, // lower than before: should not overwrite duration
      maxScrollPercent: 90,
      additionalPageViews: 2,
    });

    const summary = await getVisitSummary();
    expect(summary.totalVisits).toBe(1);
    expect(summary.avgDurationSeconds).toBe(30);
  });
});

describe("recordSectionViews / recordPageViews", () => {
  it("dedupes sections by upserting time and records multiple page views", async () => {
    const code = await createRecruiterLink("Reclutador X");
    const visitId = await createVisit({ ...baseInput, recruiterCode: code });

    await recordSectionViews(visitId, [{ section: "about", timeSeconds: 5 }]);
    await recordSectionViews(visitId, [{ section: "about", timeSeconds: 12 }]);
    await recordPageViews(visitId, [
      { path: "/", viewedAt: "2026-01-01T00:00:00.000Z" },
      { path: "/projects/idr-greenhouse", viewedAt: "2026-01-01T00:00:05.000Z" },
    ]);

    const [visit] = await getVisitsByRecruiterCode(code);
    expect(visit.sections).toEqual([{ section: "about", timeSeconds: 12 }]);
    expect(visit.pages.map((page) => page.path)).toEqual([
      "/",
      "/projects/idr-greenhouse",
    ]);
  });

  it("is a no-op for empty input arrays", async () => {
    const visitId = await createVisit(baseInput);
    await expect(recordSectionViews(visitId, [])).resolves.toBeUndefined();
    await expect(recordPageViews(visitId, [])).resolves.toBeUndefined();
  });
});

describe("getVisitSummary", () => {
  it("aggregates totals, unique/returning visitors and averages", async () => {
    await createVisit({ ...baseInput, visitorUid: "uid-a", isReturning: false });
    await createVisit({ ...baseInput, visitorUid: "uid-a", isReturning: true });
    await createVisit({ ...baseInput, visitorUid: "uid-b", isReturning: false });

    const summary = await getVisitSummary();
    expect(summary.totalVisits).toBe(3);
    expect(summary.uniqueVisitors).toBe(2);
    expect(summary.returningVisits).toBe(1);
    expect(summary.visitsToday).toBe(3);
  });
});

describe("getBreakdown", () => {
  it("groups visits by the requested column, most frequent first", async () => {
    await createVisit({ ...baseInput, deviceType: "desktop" });
    await createVisit({ ...baseInput, deviceType: "desktop" });
    await createVisit({ ...baseInput, deviceType: "mobile" });

    const rows = await getBreakdown("device_type");
    expect(rows[0]).toEqual({ key: "desktop", count: 2 });
    expect(rows[1]).toEqual({ key: "mobile", count: 1 });
  });

  it("groups nulls under 'unknown'", async () => {
    await createVisit({ ...baseInput, ipCountry: null });
    const rows = await getBreakdown("ip_country");
    expect(rows).toEqual([{ key: "unknown", count: 1 }]);
  });
});

describe("getVisitsByRecruiterCode", () => {
  it("returns an empty list for a code with no visits", async () => {
    const code = await createRecruiterLink("Sin visitas");
    expect(await getVisitsByRecruiterCode(code)).toEqual([]);
  });
});
