/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { __resetDbForTests } from "@/lib/db/client";
import { createVisit, getVisitsByRecruiterCode } from "@/lib/db/visits";
import { createRecruiterLink } from "@/lib/db/recruiterLinks";
import type { CreateVisitInput } from "@/lib/db/visits";
import { POST } from "./route";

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

function makeRequest(body: unknown) {
  return new NextRequest("http://localhost/api/track/heartbeat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/track/heartbeat", () => {
  it("updates duration/scroll and records sections and page views", async () => {
    const code = await createRecruiterLink("Reclutador");
    const visitId = await createVisit({ ...baseInput, recruiterCode: code });

    const response = await POST(
      makeRequest({
        visitId,
        durationSeconds: 55,
        maxScrollPercent: 70,
        sections: [{ section: "about", timeSeconds: 8 }],
        pageViews: [{ path: "/projects/idr-greenhouse", viewedAt: "2026-01-01T00:00:00.000Z" }],
      }),
    );
    expect(response.status).toBe(200);

    const [visit] = await getVisitsByRecruiterCode(code);
    expect(visit.durationSeconds).toBe(55);
    expect(visit.maxScrollPercent).toBe(70);
    expect(visit.sections).toEqual([{ section: "about", timeSeconds: 8 }]);
    expect(visit.pages).toEqual([
      { path: "/projects/idr-greenhouse", viewedAt: "2026-01-01T00:00:00.000Z" },
    ]);
  });

  it("rejects a malformed body with 400", async () => {
    const response = await POST(makeRequest({ visitId: "abc" }));
    expect(response.status).toBe(400);
  });
});
