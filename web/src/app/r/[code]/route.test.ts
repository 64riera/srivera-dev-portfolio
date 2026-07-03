/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { __resetDbForTests } from "@/lib/db/client";
import { createRecruiterLink } from "@/lib/db/recruiterLinks";
import { RECRUITER_REF_COOKIE } from "@/lib/analytics/cookies";
import { GET } from "./route";

beforeEach(() => {
  __resetDbForTests();
});

function makeRequest(code: string) {
  return new NextRequest(`http://localhost/r/${code}`);
}

describe("GET /r/[code]", () => {
  it("sets the recruiter cookie and redirects to / for a known code", async () => {
    const code = await createRecruiterLink("Reclutador de prueba");
    const response = await GET(makeRequest(code), { params: Promise.resolve({ code }) });

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/");
    expect(response.cookies.get(RECRUITER_REF_COOKIE)?.value).toBe(code);
  });

  it("redirects to / without setting a cookie for an unknown code", async () => {
    const response = await GET(makeRequest("does-not-exist"), {
      params: Promise.resolve({ code: "does-not-exist" }),
    });

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/");
    expect(response.cookies.get(RECRUITER_REF_COOKIE)).toBeUndefined();
  });
});
