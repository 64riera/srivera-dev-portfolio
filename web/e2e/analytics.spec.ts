import { expect, test } from "@playwright/test";

const DASHBOARD_PASSWORD = "e2e-test-password";

test.describe("Recruiter links", () => {
  test("redirects home for an unknown code without setting a cookie", async ({ page, context }) => {
    await page.goto("/r/does-not-exist-e2e");
    await expect(page).toHaveURL(/\/$/);

    const cookies = await context.cookies();
    expect(cookies.find((cookie) => cookie.name === "sr_ref")).toBeUndefined();
  });

  test("tracks a real visit end to end", async ({ page }) => {
    await page.request.post("/api/admin/login", { data: { password: DASHBOARD_PASSWORD } });

    const label = `E2E Recruiter ${Date.now()}`;
    const createResponse = await page.request.post("/api/admin/links", { data: { label } });
    const { code } = await createResponse.json();

    const trackingResponse = page.waitForResponse(
      (response) => response.url().includes("/api/track/visit") && response.status() === 200,
    );
    await page.goto(`/r/${code}`);
    await expect(page).toHaveURL(/\/$/);
    await trackingResponse;

    await page.goto(`/dashboard/links/${code}`);
    await expect(page.getByText(label)).toBeVisible();
    await expect(page.getByText("Este link todavía no ha sido visitado.")).not.toBeVisible();
  });
});

test.describe("Dashboard auth", () => {
  test("redirects to /dashboard/login without a session", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/dashboard\/login$/);
  });

  test("rejects an incorrect password", async ({ page }) => {
    await page.goto("/dashboard/login");
    await page.getByPlaceholder("Contraseña").fill("wrong-password");
    await page.getByRole("button", { name: "Entrar" }).click();

    await expect(page.getByText("Contraseña incorrecta.")).toBeVisible();
    await expect(page).toHaveURL(/\/dashboard\/login$/);
  });

  test("logs in with the correct password and reaches the dashboard", async ({ page }) => {
    await page.goto("/dashboard/login");
    await page.getByPlaceholder("Contraseña").fill(DASHBOARD_PASSWORD);
    await page.getByRole("button", { name: "Entrar" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText("Visitas totales")).toBeVisible();
  });
});
