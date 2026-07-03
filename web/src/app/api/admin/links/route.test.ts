/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { __resetDbForTests } from "@/lib/db/client";
import { createRecruiterLink } from "@/lib/db/recruiterLinks";
import { GET, POST } from "./route";

beforeEach(() => {
  __resetDbForTests();
});

function makeRequest(body: unknown) {
  return new NextRequest("http://localhost/api/admin/links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("GET /api/admin/links", () => {
  it("lists existing recruiter links", async () => {
    await createRecruiterLink("Reclutador A");
    const response = await GET();
    const data = await response.json();
    expect(data.links).toHaveLength(1);
    expect(data.links[0].label).toBe("Reclutador A");
  });
});

describe("POST /api/admin/links", () => {
  it("creates a recruiter link from a label", async () => {
    const response = await POST(makeRequest({ label: "Reclutador de Netflix" }));
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.code).toBe("reclutador-de-netflix");
  });

  it("rejects an empty label with 400", async () => {
    const response = await POST(makeRequest({ label: "   " }));
    expect(response.status).toBe(400);
  });
});
