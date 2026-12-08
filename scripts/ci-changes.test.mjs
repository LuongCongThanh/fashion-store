import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { MAX_FILES_LENGTH, isDocs, isDockerInput, isFrameworkUpdate, plan } from './ci-changes.mjs';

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
    assert.deepEqual(
      [out.backend, out.cms, out.storefront, out.e2e, out.apps, out.docker],
      [false, false, false, false, false, false],
    );
    assert.equal(out.code_files, '');
  });

  test('a CMS change runs the CMS jobs and the journeys, not the Backend or the Storefront', () => {
    const out = run(['apps/cms/src/main.ts', 'apps/cms/README.md']);
    assert.deepEqual([out.backend, out.cms, out.storefront, out.e2e, out.apps], [false, true, false, true, true]);
    assert.equal(out.code_files, 'apps/cms/src/main.ts');
  });

  test('a root script change runs no app job', () => {
    const out = run(['scripts/audit.mjs']);
    assert.deepEqual([out.apps, out.e2e, out.docker, out.full], [false, false, false, false]);
  });

  test('a Backend source change does not build the Docker image; its inputs and the Prisma schema do', () => {
    assert.equal(run(['apps/backend/src/main.ts']).docker, false);
    for (const file of [
      'apps/backend/Dockerfile',
      'apps/backend/package.json',
      'package.json',
      'pnpm-lock.yaml',
      'pnpm-workspace.yaml',
      'apps/backend/prisma/schema/product.prisma',
    ]) {
      assert.ok(isDockerInput(file), file);
      assert.equal(run([file]).docker, true, file);
    }
    assert.ok(!isDockerInput('apps/cms/package.json'));
  });

  test('an app change alone does not run everything, so the browser suites wait for the nightly run', () => {
    assert.equal(run(['apps/storefront/src/app/page.tsx', 'apps/cms/src/main.ts']).full, false);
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

  test('a workflow, setup action or Node version change, or full, runs everything', () => {
    for (const out of [
      run(['.github/workflows/ci.yml']),
      run(['.github/actions/setup-workspace/action.yml']),
      run(['.nvmrc']),
      run([], true),
    ]) {
      assert.equal(out.full, true);
      assert.deepEqual(
        [out.backend, out.cms, out.storefront, out.e2e, out.docker, out.docs],
        [true, true, true, true, true, true],
      );
    }
  });

  test('a Dependabot PR of the framework group runs everything, so the browser suites see a Next or React bump', () => {
    for (const ref of [
      'dependabot/npm_and_yarn/dev/framework-0e07126c88',
      'dependabot/npm_and_yarn/framework-1a2b3c',
    ]) {
      assert.ok(isFrameworkUpdate(ref), ref);
      assert.equal(plan({ files: ['pnpm-lock.yaml'], full: false, headRef: ref, affected }).full, true, ref);
    }
    for (const ref of [
      'dependabot/npm_and_yarn/dev/npm-minor-patch-0e07126c88',
      'feature/framework-upgrade',
      '',
      undefined,
    ]) {
      assert.ok(!isFrameworkUpdate(ref), String(ref));
    }
    assert.equal(
      plan({
        files: ['pnpm-lock.yaml'],
        full: false,
        headRef: 'dependabot/npm_and_yarn/dev/npm-minor-patch-0e07126c88',
        affected,
      }).full,
      false,
    );
  });

  test('a file list too long for a command line runs everything', () => {
    const files = Array.from(
      { length: Math.ceil(MAX_FILES_LENGTH / 20) + 1 },
      (_, i) => `apps/cms/src/f${String(i).padStart(9, '0')}.ts`,
    );
    assert.equal(run(files).full, true);
  });
});
