import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    // Runs the same standalone server the Docker image ships, not `next
    // start` — this project's next.config.ts sets output: "standalone", and
    // `next start` warns it doesn't work with that configuration.
    command: `npm run build:e2e && PORT=${PORT} npm run start:standalone`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: {
      DASHBOARD_PASSWORD: "e2e-test-password",
      DASHBOARD_SESSION_SECRET: "e2e-test-session-secret",
      SITE_URL: `http://localhost:${PORT}`,
    },
  },
});
