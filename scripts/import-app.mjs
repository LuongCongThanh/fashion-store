#!/usr/bin/env node
// Import one application repository into apps/<name> with its history (ADR 0009, workspace#15).
//
//   node scripts/import-app.mjs <owner/repo> <apps/name> [branch] [tag-glob]
//
// Clones the branch (default `dev`) into a temporary folder, rewrites every path under
// <apps/name> with git-filter-repo, rewrites "(#N)" in commit messages to "(<owner/repo>#N)" so
// links keep pointing at the old repository's pull requests, then merges that history into the
// current branch with --allow-unrelated-histories. Tags matching [tag-glob] come along, pointing
// at the rewritten commits (the Backend's openapi-v* tags, until workspace#18 drops them).
// The rewrite is deterministic: running it again on the same branch gives the same commits.
// Needs git-filter-repo: `python -m pip install --user git-filter-repo`.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [repo, target, branch = 'dev', tagGlob] = process.argv.slice(2);
if (!repo || !target?.startsWith('apps/')) {
  console.error('usage: node scripts/import-app.mjs <owner/repo> <apps/name> [branch] [tag-glob]');
  process.exit(2);
}

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'inherit', ...opts });
const python = process.platform === 'win32' ? 'python' : 'python3';
const tmp = mkdtempSync(join(tmpdir(), 'import-app-'));

try {
  run('git', ['clone', '--quiet', ...(tagGlob ? [] : ['--no-tags']), '--single-branch', '--branch', branch, `https://github.com/${repo}.git`, tmp]);
  const callback = `return re.sub(rb'\\(#(\\d+)\\)', rb'(${repo}#\\1)', message)`;
  run(python, ['-m', 'git_filter_repo', '--quiet', '--to-subdirectory-filter', target, '--message-callback', callback], { cwd: tmp });
  run('git', ['fetch', '--quiet', '--no-tags', tmp, branch]);
  run('git', ['merge', '--no-edit', '--allow-unrelated-histories', '-m', `chore(repo): import ${repo} ${branch} into ${target}`, 'FETCH_HEAD']);
  if (tagGlob) run('git', ['fetch', '--quiet', '--no-tags', tmp, `refs/tags/${tagGlob}:refs/tags/${tagGlob}`]);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
