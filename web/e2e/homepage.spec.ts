import { expect, test } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads with the hero, nav and every section present", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Sergio Rivera/);
    await expect(page.locator("#top")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Sergio");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Rivera");

    await expect(page.locator("nav")).toBeVisible();

    for (const id of ["about", "experience", "project", "stack", "education", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    await expect(page.locator("footer")).toBeAttached();
  });
});
