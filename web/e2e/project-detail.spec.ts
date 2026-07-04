import { expect, test } from "@playwright/test";
import { fallbackContent as content } from "../src/data/fallbackContent";

test.describe("Project detail pages", () => {
  test("clicking a project card navigates to its own detail page", async ({ page }) => {
    await page.goto("/");

    const firstSlug = content.es.proj.items[0].slug;
    await page.locator(`#project a[href="/projects/${firstSlug}"]`).first().click();

    await expect(page).toHaveURL(`/projects/${firstSlug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /←/ })).toBeVisible();
  });

  test("loads a project page directly and renders its award badge", async ({ page }) => {
    const idrEs = content.es.proj.items.find((item) => item.slug === "idr-greenhouse")!;
    const idrEn = content.en.proj.items.find((item) => item.slug === "idr-greenhouse")!;

    await page.goto("/projects/idr-greenhouse");

    const title = await page.getByRole("heading", { level: 1 }).textContent();
    expect([idrEs.title, idrEn.title]).toContain(title);
    await expect(page.getByText(idrEs.award!).or(page.getByText(idrEn.award!))).toBeVisible();
  });

  test("shows a 404 for an unknown project slug", async ({ page }) => {
    const response = await page.goto("/projects/does-not-exist");
    expect(response?.status()).toBe(404);
  });
});
