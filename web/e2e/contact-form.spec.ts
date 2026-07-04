import { expect, test } from "@playwright/test";
import { fallbackContent as content } from "../src/data/fallbackContent";

test.describe("Contact form", () => {
  test("submits the form and shows the sent confirmation", async ({ page }) => {
    await page.goto("/");

    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();

    await contact.getByLabel(content.en.contact.nameLabel).fill("Jane Doe");
    await contact.getByLabel(content.en.contact.emailLabel).fill("jane@example.com");
    await contact.getByLabel(content.en.contact.msgLabel).fill("Hello from the E2E suite!");

    await contact.getByRole("button", { name: new RegExp(content.en.contact.send) }).click();

    await expect(contact.getByText(content.en.contact.sentTitle)).toBeVisible();
    await expect(contact.getByText(content.en.contact.sentMsg)).toBeVisible();
  });
});
