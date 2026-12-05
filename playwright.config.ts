import { defineConfig, devices } from "@playwright/test"

/**
 * Smoke + accessibility tests against a running site:
 *   E2E_BASE_URL=https://<preview-domain> yarn test:e2e
 * (default http://localhost:3000 — start `yarn dev` first). First run on a
 * machine: `npx playwright install chromium`.
 */
export default defineConfig({
  testDir: "./e2e",
  reporter: "list",
  use: { baseURL: process.env.E2E_BASE_URL || "http://localhost:3000" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
})
