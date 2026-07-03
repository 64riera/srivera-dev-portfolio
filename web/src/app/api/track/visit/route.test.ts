/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { __resetDbForTests } from "@/lib/db/client";
import { getVisitsByRecruiterCode } from "@/lib/db/visits";
import { createRecruiterLink } from "@/lib/db/recruiterLinks";
import { POST } from "./route";

beforeEach(() => {
  __resetDbForTests();
});

const VALID_BODY = {
  language: "es",
  referrer: null,
  path: "/",
  query: null,
  timezone: "America/Mexico_City",
  viewportWidth: 1440,
  viewportHeight: 900,
  screenWidth: 1440,
  screenHeight: 900,
  connectionType: "4g",
  visitorUid: "uid-1",
  isReturning: false,
};

function makeRequest(body: unknown, cookie?: string) {
  return new NextRequest("http://localhost/api/track/visit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "user-agent": "test-agent",
      ...(cookie ? { cookie } : {}),
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/track/visit", () => {
  it("creates a visit and returns its id", async () => {
    const response = await POST(makeRequest(VALID_BODY));
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(typeof data.visitId).toBe("string");
  });

  it("associates the visit with the recruiter code from the sr_ref cookie", async () => {
    const code = await createRecruiterLink("Reclutador de prueba");
    await POST(makeRequest(VALID_BODY, `sr_ref=${code}`));

    const visits = await getVisitsByRecruiterCode(code);
    expect(visits).toHaveLength(1);
  });

  it("rejects a malformed body with 400", async () => {
    const response = await POST(makeRequest({ language: "es" }));
    expect(response.status).toBe(400);
  });
});
