import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { checkPrCommand, mergesPullRequest, shellWords } from './check-pr-command.mjs';

const template = readFileSync(fileURLToPath(new URL('../.github/pull_request_template.md', import.meta.url)), 'utf8');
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
  assert.deepEqual(
    checkPrCommand('cd /repo && gh pr create --title "chore(x): y" --body-file body.md', '/elsewhere', read),
    [],
  );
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
    spawnSync(process.execPath, [hook], {
      input: JSON.stringify({ tool_input: { command }, cwd: process.cwd() }),
      encoding: 'utf8',
    });

  const blocked = run('gh pr create --title t --body x');
  assert.equal(blocked.status, 2);
  assert.match(blocked.stderr, /--body-file/);
  assert.equal(run('git status').status, 0);
});

test('PR guard hooks pass their script path as part of the command', () => {
  const settingsPaths = [
    '../.claude/settings.json',
    '../apps/cms/.claude/settings.json',
    '../apps/storefront/.claude/settings.json',
  ];

  for (const settingsPath of settingsPaths) {
    const settings = JSON.parse(readFileSync(fileURLToPath(new URL(settingsPath, import.meta.url)), 'utf8'));
    const bashHooks = settings.hooks.PreToolUse.find((hook) => hook.matcher === 'Bash')?.hooks ?? [];
    const bashHook = bashHooks.find((hook) => hook.command?.includes('check-pr-command.mjs'));

    assert.ok(bashHook, `${settingsPath} should register the PR guard`);
    assert.equal(bashHook.args, undefined, `${settingsPath} should pass arguments in the command string`);
  }
});

test('a PR merge is recognised however it is written', () => {
  assert.equal(mergesPullRequest('gh pr merge 229 --squash --delete-branch'), true);
  assert.equal(mergesPullRequest('cd fe && gh pr merge 229 --squash 2>&1 | tail -3'), true);
  assert.equal(mergesPullRequest('gh -R owner/repo pr merge 7 --squash'), true);
  assert.equal(mergesPullRequest('gh api -X PUT repos/owner/repo/pulls/7/merge -f merge_method=squash'), true);
});

test('other gh and git commands are not a PR merge', () => {
  assert.equal(mergesPullRequest('gh pr view 7 && gh pr checks 7'), false);
  assert.equal(mergesPullRequest('git merge origin/dev'), false);
  assert.equal(mergesPullRequest('git commit -m "gh pr merge later"'), false);
  assert.equal(mergesPullRequest('gh api repos/owner/repo/pulls/7'), false);
});

test('the hook asks the user before a PR merge', () => {
  const hook = fileURLToPath(new URL('./check-pr-command.mjs', import.meta.url));
  const merge = spawnSync(process.execPath, [hook], {
    input: JSON.stringify({ tool_input: { command: 'gh pr merge 7 --squash' }, cwd: process.cwd() }),
    encoding: 'utf8',
  });

  assert.equal(merge.status, 0);
  assert.equal(JSON.parse(merge.stdout).hookSpecificOutput.permissionDecision, 'ask');
});
