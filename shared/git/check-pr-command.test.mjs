// Synced from the fashion-store workspace (shared/git/). Edit it there, not here.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { checkPrCommand, shellWords } from './check-pr-command.mjs';

const template = readFileSync(fileURLToPath(new URL('./github/pull_request_template.md', import.meta.url)), 'utf8');
const goodBody = template
  .replace('- [ ] chore', '- [x] chore')
  .replace(/- \[ \] Code review:[^\n]*/, '- [x] Code review: no findings');
const files = { [resolve('/repo', 'body.md')]: goodBody, [resolve('/repo', 'bad.md')]: '# Pull Request\n' };
const read = (path) => {
  if (!(path in files)) throw new Error('missing');
  return files[path];
};

test('shellWords keeps quoted words together', () => {
  assert.deepEqual(shellWords(`gh pr create --title "chore(x): a b" -F 'my body.md'`), [
    'gh',
    'pr',
    'create',
    '--title',
    'chore(x): a b',
    '-F',
    'my body.md',
  ]);
});

test('a quoted separator does not split the command', () => {
  assert.deepEqual(checkPrCommand('git commit -m "a; then gh pr create --body x" && git log', '/repo', read), []);
});

test('commands that send no PR body pass', () => {
  assert.deepEqual(checkPrCommand('git status && gh pr view 7', '/repo', read), []);
  assert.deepEqual(checkPrCommand('gh pr edit 7 --add-label type:chore', '/repo', read), []);
});

test('a body file that follows the template passes, relative to a leading cd', () => {
  assert.ok(goodBody.includes('- [x] Code review: no findings'), 'fixture must tick the code-review line');
  assert.deepEqual(checkPrCommand('cd /repo && gh pr create --title "chore(x): y" --body-file body.md', '/elsewhere', read), []);
});

test('a body file missing template sections is blocked', () => {
  const problems = checkPrCommand('gh pr edit 7 --body-file=bad.md', '/repo', read);
  assert.ok(problems.some((problem) => problem.startsWith('Missing required section')));
});

test('an inline body, a stdin body or a create without a body file is blocked', () => {
  assert.equal(checkPrCommand('gh pr create --title t --body "x"', '/repo', read).length, 1);
  assert.equal(checkPrCommand('gh pr edit 7 -F -', '/repo', read).length, 1);
  assert.equal(checkPrCommand('gh pr create --fill', '/repo', read).length, 1);
});

test('a missing body file is reported', () => {
  assert.match(checkPrCommand('gh pr create -F nope.md', '/repo', read)[0], /not found/);
});

test('the hook exits 2 with the problems on stderr and 0 for other commands', () => {
  const hook = fileURLToPath(new URL('./check-pr-command.mjs', import.meta.url));
  const run = (command) =>
    spawnSync(process.execPath, [hook], { input: JSON.stringify({ tool_input: { command }, cwd: process.cwd() }), encoding: 'utf8' });

  const blocked = run('gh pr create --title t --body x');
  assert.equal(blocked.status, 2);
  assert.match(blocked.stderr, /--body-file/);
  assert.equal(run('git status').status, 0);
});
