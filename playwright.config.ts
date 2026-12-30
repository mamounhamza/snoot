import { defineConfig, devices } from "@playwright/test";

const PORT = 3211;

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "test-results",
  fullyParallel: true,
  workers: 6,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Uses the installed Google Chrome. For Playwright's own browser, run
    // `npx playwright install chromium` and set PW_CHANNEL to nothing.
    channel: process.env.PW_CHANNEL ?? "chrome",
    // Fails quickly instead of waiting for the whole test to time out.
    actionTimeout: 8_000,
    trace: "retain-on-failure",
  },
  projects: [{ name: "phone", use: { ...devices["Pixel 7"], channel: process.env.PW_CHANNEL ?? "chrome", viewport: { width: 390, height: 844 } } }],
  webServer: {
    // A separate database, emptied before every run.
    command: `tsx scripts/reset-e2e-db.ts && next start -p ${PORT}`,
    url: `http://localhost:${PORT}/robots.txt`,
    reuseExistingServer: false,
    env: {
      DATABASE_DIR: "data/e2e",
      DATABASE_URL: process.env.E2E_DATABASE_URL ?? "",
      APP_URL: `http://localhost:${PORT}`,
      BETTER_AUTH_SECRET: "only-for-browser-tests-0123456789abcdef",
      // Messages are saved as files, and never sent, even when .env has real email settings.
      SMTP_URL: "",
      MAIL_FOLDER: "data/e2e-mail",
      // Browser tests must never spend money, even when .env has a key.
      ANTHROPIC_API_KEY: "",
      ANTHROPIC_PROFILE: "",
    },
  },
});
