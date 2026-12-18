import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/experience-browser",
  outputDir: "test-results/experience-runs",
  workers: 1,
  timeout: 90000,
  expect: { timeout: 20000 },
  use: {
    baseURL: process.env.EXPERIENCE_TEST_URL || "http://localhost:3000",
    browserName: "chromium",
    channel: "chromium",
    headless: true,
  },
  webServer: process.env.EXPERIENCE_TEST_URL
    ? undefined
    : {
        command: "node node_modules/next/dist/bin/next dev --turbopack -p 3000",
        url: "http://localhost:3000/experience",
        reuseExistingServer: true,
        timeout: 120000,
      },
});
