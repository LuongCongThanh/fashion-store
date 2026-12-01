// The suite's `test`: on failure it attaches each application's log from this run (e2e/.run/<app>.log).

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { test as base } from '@playwright/test';

import { RUN_DIR } from './env.ts';

export const test = base.extend<{ appLogs: void }>({
  appLogs: [
    async ({}, use, testInfo) => {
      await use();
      if (testInfo.status === testInfo.expectedStatus) return;
      for (const app of ['backend', 'storefront', 'cms']) {
        const file = join(RUN_DIR, `${app}.log`);
        if (existsSync(file)) await testInfo.attach(`${app}.log`, { body: readFileSync(file), contentType: 'text/plain' });
      }
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
