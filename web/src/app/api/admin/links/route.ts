import { NextRequest, NextResponse } from "next/server";
import { createRecruiterLink, listRecruiterLinksWithStats } from "@/lib/db/recruiterLinks";

export async function GET() {
  const links = await listRecruiterLinksWithStats();
  return NextResponse.json({ links });
}

interface CreateLinkRequestBody {
  label: string;
}

function isCreateLinkRequestBody(value: unknown): value is CreateLinkRequestBody {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as CreateLinkRequestBody).label === "string" &&
    (value as CreateLinkRequestBody).label.trim().length > 0
  );
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!isCreateLinkRequestBody(body)) {
    return NextResponse.json({ error: "Label is required" }, { status: 400 });
  }
  const code = await createRecruiterLink(body.label.trim());
  return NextResponse.json({ code });
}
