// Full-stack journeys (docs/canonical/testing/critical-journeys.md, ADR 0003). The suite talks to the three running
// applications over HTTP and the browser only; it never imports their source.

import { defineConfig, devices } from '@playwright/test';

import { BACKEND_URL, CMS_URL, STOREFRONT_URL } from './support/env.ts';

const ci = Boolean(process.env.CI);
// A build is slow; the start-up waits for it.
const START_TIMEOUT = 15 * 60_000;

export default defineConfig({
  testDir: './journeys',
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  workers: ci ? 2 : undefined,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: ci ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: STOREFRONT_URL,
    locale: 'vi-VN',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      name: 'backend',
      command: 'node scripts/start.ts backend',
      url: `${BACKEND_URL}/api/v1/health/ready`,
      timeout: START_TIMEOUT,
      reuseExistingServer: false,
      stdout: 'pipe',
    },
    {
      name: 'storefront',
      command: 'node scripts/start.ts storefront',
      url: STOREFRONT_URL,
      timeout: START_TIMEOUT,
      reuseExistingServer: false,
      stdout: 'pipe',
    },
    {
      name: 'cms',
      command: 'node scripts/start.ts cms',
      url: CMS_URL,
      timeout: START_TIMEOUT,
      reuseExistingServer: false,
      stdout: 'pipe',
    },
  ],
});
