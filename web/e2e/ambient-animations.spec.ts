import { expect, test } from "@playwright/test";

/**
 * Regression test for a bug where ambient CSS animations (aurora glow,
 * avatar rings, marquee, nav sheen) were declared in per-component CSS
 * Modules but their @keyframes lived in a plain global stylesheet. CSS
 * Modules scope animation-name identifiers per file, so the browser
 * resolved a keyframe name that never existed: animationPlayState reported
 * "running", but nothing actually moved. Sampling a computed style at two
 * points in time is the only way to catch that class of bug — lint,
 * type-checking and a build all pass either way.
 */
test.describe("Ambient animations", () => {
  test("aurora, avatar rings, marquee and nav sheen actually animate", async ({ page }) => {
    await page.goto("/");

    const sample = () =>
      page.evaluate(() => {
        function transformOf(selector: string) {
          const el = document.querySelector(selector);
          return el ? getComputedStyle(el).transform : null;
        }
        function backgroundPositionOf(selector: string) {
          const el = document.querySelector(selector);
          return el ? getComputedStyle(el).backgroundPosition : null;
        }
        return {
          aurora: transformOf('header div[class*="aurora"]'),
          avatarRing: transformOf('div[class*="desktopRingSpin"]:not([class*="Rev"])'),
          marquee: transformOf('div[class*="track"]'),
          navSheen: backgroundPositionOf('nav div[class*="sheen"]'),
        };
      });

    const before = await sample();
    await page.waitForTimeout(1500);
    const after = await sample();

    expect(before.aurora).not.toBeNull();
    expect(after.aurora).not.toBe(before.aurora);
    expect(after.avatarRing).not.toBe(before.avatarRing);
    expect(after.marquee).not.toBe(before.marquee);
    expect(after.navSheen).not.toBe(before.navSheen);
  });
});
