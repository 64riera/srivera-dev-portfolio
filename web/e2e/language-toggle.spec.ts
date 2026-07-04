import { expect, test } from "@playwright/test";
import { fallbackContent as content } from "../src/data/fallbackContent";

test.describe("Language toggle", () => {
  test("switches the visible hero copy between Spanish and English", async ({ page }) => {
    await page.goto("/");

    // Uses the hero greeting ("// Hi, I'm" / "// Hola, soy") rather than the
    // role text: the terminal's typing effect renders a prefix of a string
    // that starts with the role text too, which would make that match
    // ambiguous (and flaky) while it's still typing.
    const hero = page.locator("#top");
    const startedInSpanish = await hero.getByText(content.es.hero.greeting).isVisible();
    const [before, after] = startedInSpanish
      ? [content.es, content.en]
      : [content.en, content.es];

    await expect(hero.getByText(before.hero.greeting)).toBeVisible();

    await page.locator("nav button").click();

    await expect(hero.getByText(after.hero.greeting)).toBeVisible();
  });
});
