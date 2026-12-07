import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prePushTypecheck, resolveNxCli } from './pre-push-typecheck.mjs';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

function check(files, failure, projects = ['backend', 'cms', 'storefront', 'e2e']) {
  const calls = [];
  const run = (command, args) => {
    calls.push({ command, args });
    if (args[0] === 'rev-parse') {
      if (failure === 'base') throw new Error('missing base');
      return '';
    }
    if (args[0] === 'diff') return files.join('\0') + '\0';
    if (args[1] === 'show') return JSON.stringify(projects);
    if (failure === 'typecheck' && args[1] === 'affected') throw new Error('typecheck failed');
  };
  return { calls, run: () => prePushTypecheck({ run, log() {}, nxCli: 'fixture-nx.js' }) };
}

test('docs, workflow-only and empty changes skip local typecheck', () => {
  for (const files of [
    [],
    ['docs/guide.md'],
    ['.github/workflows/ci.yml'],
    ['apps/cms/README.md', '.github/actions/setup-workspace/action.yml'],
  ]) {
    const fixture = check(files);
    fixture.run();
    assert.equal(fixture.calls.length, 2);
  }
});

test('contract, E2E and root config changes use the Nx graph against committed HEAD', () => {
  for (const file of [
    'packages/api-contract/scripts/build.mjs',
    'apps/backend/docs/openapi/openapi.json',
    'e2e/tests/cart.spec.ts',
    'nx.json',
    'apps/cms/src/main.ts',
  ]) {
    const fixture = check([file]);
    fixture.run();
    const call = fixture.calls.at(-1);
    assert.equal(call.command, process.execPath);
    assert.deepEqual(call.args.slice(1), [
      'affected',
      '--target=typecheck',
      '--base=origin/dev',
      '--head=HEAD',
      '--excludeTaskDependencies',
      '--outputStyle=static',
    ]);
  }
});

test('prepare only generated types and never build applications for local typecheck', () => {
  const consumers = check(['packages/api-contract/scripts/build.mjs']);
  consumers.run();
  const targets = consumers.calls.filter(({ args }) => args[1] === 'run').map(({ args }) => args[2]);
  assert.deepEqual(targets, ['api-contract:build', 'backend:prisma:generate']);
  const e2e = check(['e2e/tests/cart.spec.ts'], undefined, ['e2e']);
  e2e.run();
  assert.equal(
    e2e.calls.some(({ args }) => args[1] === 'run'),
    false,
  );
});

test('missing comparison base and failing typecheck block the push', () => {
  assert.throws(check(['nx.json'], 'base').run, /missing base/);
  assert.throws(check(['nx.json'], 'typecheck').run, /typecheck failed/);
});

test('resolve the Nx CLI from its package bin metadata, including dist layouts', (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'nx-cli-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, 'dist/bin'), { recursive: true });
  writeFileSync(join(directory, 'package.json'), JSON.stringify({ bin: { nx: './dist/bin/nx.js' } }));
  writeFileSync(join(directory, 'dist/bin/nx.js'), 'process.stdout.write("fixture-cli");');
  assert.equal(execFileSync(process.execPath, [resolveNxCli(directory)], { encoding: 'utf8' }), 'fixture-cli');
});
