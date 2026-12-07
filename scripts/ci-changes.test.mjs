import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { MAX_FILES_LENGTH, isDocs, plan } from './ci-changes.mjs';

// Stands in for `nx show projects --affected`: each app reaches itself and the e2e journeys.
const affected = (files) => {
  const apps = new Set();
  for (const file of files) {
    const app = /^apps\/([^/]+)\//.exec(file)?.[1];
    if (app) apps.add(app).add('e2e');
    if (file === 'pnpm-lock.yaml') ['backend', 'cms', 'storefront', 'e2e'].forEach((a) => apps.add(a));
  }
  return [...apps];
};

const run = (files, full = false) => plan({ files, full, affected });

describe('ci-changes', () => {
  test('Markdown and installed skills are docs; hooks, scripts and the contract are not', () => {
    assert.ok(isDocs('apps/backend/docs/canonical/adr/0001-x.md'));
    assert.ok(isDocs('.claude/skills/tdd/scripts/run.sh'));
    assert.ok(isDocs('apps/cms/.agents/skills/vue/SKILL.md'));
    assert.ok(!isDocs('apps/backend/docs/openapi/openapi.json'));
    assert.ok(!isDocs('apps/backend/.claude/hooks/protect-files.sh'));
  });

  test('a docs-only change runs only the docs checks', () => {
    const out = run(['apps/backend/README.md', 'docs/supporting/plan/README.md']);
    assert.equal(out.docs, true);
    assert.deepEqual([out.backend, out.cms, out.storefront, out.e2e, out.apps, out.scripts], [false, false, false, false, false, false]);
    assert.equal(out.code_files, '');
  });

  test('a CMS change runs the CMS jobs and the journeys, not the Backend or the Storefront', () => {
    const out = run(['apps/cms/src/main.ts', 'apps/cms/README.md']);
    assert.deepEqual([out.backend, out.cms, out.storefront, out.e2e, out.apps], [false, true, false, true, true]);
    assert.equal(out.code_files, 'apps/cms/src/main.ts');
  });

  test('a root script change runs the scripts on Windows, and no app job', () => {
    const out = run(['scripts/audit.mjs']);
    assert.equal(out.scripts, true);
    assert.equal(out.apps, false);
  });

  test('an app hook change is app code', () => {
    const out = run(['apps/backend/.claude/hooks/protect-files.sh']);
    assert.equal(out.backend, true);
  });

  test('a lockfile change is a dependency change and reaches every app', () => {
    const out = run(['pnpm-lock.yaml', 'apps/cms/package.json']);
    assert.equal(out.deps, true);
    assert.deepEqual([out.backend, out.cms, out.storefront, out.e2e], [true, true, true, true]);
  });

  test('a workflow change, or full, runs everything', () => {
    for (const out of [run(['.github/workflows/ci.yml']), run([], true)]) {
      assert.equal(out.full, true);
      assert.deepEqual([out.backend, out.cms, out.storefront, out.e2e, out.scripts, out.docs], [true, true, true, true, true, true]);
    }
  });

  test('a file list too long for a command line runs everything', () => {
    const files = Array.from({ length: Math.ceil(MAX_FILES_LENGTH / 20) + 1 }, (_, i) => `apps/cms/src/f${String(i).padStart(9, '0')}.ts`);
    assert.equal(run(files).full, true);
  });
});
