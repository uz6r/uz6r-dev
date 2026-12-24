import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// Set E2E_BASE_URL to run against a deployed site. Tests that submit the form are skipped there.
const deployedUrl = process.env.E2E_BASE_URL;
const PORT = 3210;
const PREINSTALLED_CHROMIUM = "/opt/pw-browsers/chromium";

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    workers: process.env.CI ? 2 : 3,
    reporter: process.env.CI ? [["github"], ["list"]] : "line",
    use: {
        baseURL: deployedUrl ?? `http://localhost:${PORT}`,
        actionTimeout: 8_000,
        trace: "retain-on-failure",
        launchOptions: existsSync(PREINSTALLED_CHROMIUM)
            ? { executablePath: PREINSTALLED_CHROMIUM }
            : {},
    },
    projects: [
        { name: "desktop", use: devices["Desktop Chrome"] },
        { name: "phone", use: devices["Pixel 7"] },
    ],
    webServer: deployedUrl
        ? undefined
        : {
              command: `pnpm exec next start -p ${PORT}`,
              url: `http://localhost:${PORT}`,
              // Blank on purpose: a test run must never send a real email.
              env: { RESEND_API_KEY: "", RESEND_FROM: "", CONTACT_TO_EMAIL: "" },
          },
});
