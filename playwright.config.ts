/**
 * Automated browser tests (Playwright, dev dependency only: never part of the built site and
 * never run by `pnpm build` or on Netlify). Run with `pnpm test`.
 *
 * - Uses the Google Chrome installed on this computer (channel "chrome"), so Playwright does not
 *   need to download its own browsers.
 * - Builds the site and serves dist/ with `astro preview` on port 4410, so it never clashes with
 *   `pnpm dev` on 4321.
 */
import { defineConfig } from '@playwright/test';

const port = 4410;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${port}`,
    channel: 'chrome',
    locale: 'pl-PL',
  },
  webServer: {
    // --ignore-lock: Astro allows one preview per project; this lets the tests run next to yours.
    command: `pnpm build && pnpm preview --port ${port} --ignore-lock`,
    url: `http://localhost:${port}/`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
