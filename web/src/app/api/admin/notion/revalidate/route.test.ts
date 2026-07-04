/**
 * @jest-environment node
 */
jest.mock("next/cache", () => ({
  revalidateTag: jest.fn(),
  unstable_cache: (fn: unknown) => fn,
}));

import { revalidateTag } from "next/cache";
import { PORTFOLIO_CONTENT_TAG } from "@/lib/notion/content";
import { POST } from "./route";

describe("POST /api/admin/notion/revalidate", () => {
  it("revalidates the portfolio content cache tag", async () => {
    const response = await POST();

    expect(revalidateTag).toHaveBeenCalledWith(PORTFOLIO_CONTENT_TAG, "seconds");
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.ok).toBe(true);
  });
});
