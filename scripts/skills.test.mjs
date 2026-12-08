import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, describe, it } from 'node:test';

import { check, sync } from './skills.mjs';

const scratch = [];
after(() => scratch.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

function write(root, path, body) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), body);
}

/** A workspace with one root skill (`tdd`) in every agent folder and one app with its own skill. */
function workspace() {
  const root = mkdtempSync(join(tmpdir(), 'skills-'));
  scratch.push(root);
  for (const dir of ['.agents', '.claude', '.github']) {
    write(root, `${dir}/skills/tdd/SKILL.md`, '# tdd\n');
    write(root, `${dir}/skills/tdd/refs/loop.md`, 'loop\n');
  }
  write(root, 'skills-lock.json', JSON.stringify({ skills: { tdd: {} } }));
  write(root, 'apps/cms/.agents/skills/vue/SKILL.md', '# vue\n');
  write(root, 'apps/cms/skills-lock.json', JSON.stringify({ skills: { vue: {} } }));
  return root;
}

describe('root skills', () => {
  it('accepts one copy per agent at the root and app-only skills in the app', () => {
    assert.deepEqual(check(workspace()), []);
  });

  it('rejects a mirror that differs from the source, down to a nested file', () => {
    const root = workspace();
    write(root, '.github/skills/tdd/refs/loop.md', 'edited\n');
    assert.match(check(root).join('\n'), /\.github\/skills\/tdd differs/);
  });

  it('rejects a mirror skill with no source and a missing mirror', () => {
    const root = workspace();
    write(root, '.claude/skills/orphan/SKILL.md', '# orphan\n');
    rmSync(join(root, '.github/skills/tdd'), { recursive: true });
    const errors = check(root).join('\n');
    assert.match(errors, /\.claude\/skills\/orphan has no source/);
    assert.match(errors, /\.github\/skills\/tdd is missing/);
  });

  it('rejects an app copy of a root skill, in any agent folder or lockfile', () => {
    const root = workspace();
    write(root, 'apps/cms/.claude/skills/tdd/SKILL.md', '# tdd\n');
    write(root, 'apps/cms/skills-lock.json', JSON.stringify({ skills: { tdd: {} } }));
    const errors = check(root).join('\n');
    assert.match(errors, /apps\/cms\/\.claude\/skills\/tdd duplicates the root skill/);
    assert.match(errors, /apps\/cms\/skills-lock\.json lists the root skill tdd/);
  });

  it('rejects a root skill the lockfile does not list, and a locked skill that is gone', () => {
    const root = workspace();
    write(root, 'skills-lock.json', JSON.stringify({ skills: { gone: {} } }));
    const errors = check(root).join('\n');
    assert.match(errors, /skills-lock\.json does not list tdd/);
    assert.match(errors, /skills-lock\.json lists gone/);
  });

  it('sync copies the source over both mirrors and drops skills the source no longer has', () => {
    const root = workspace();
    write(root, '.agents/skills/tdd/SKILL.md', '# tdd v2\n');
    write(root, '.claude/skills/orphan/SKILL.md', '# orphan\n');
    sync(root);
    assert.deepEqual(check(root), []);
  });

  it("rejects an app's Claude copy that differs from its source, and a Codex hook that differs or has no source", () => {
    const root = workspace();
    write(root, 'apps/cms/.claude/skills/vue/SKILL.md', '# vue, edited\n');
    write(root, 'apps/cms/.claude/hooks/guard.sh', 'echo guard\n');
    write(root, 'apps/cms/.codex/hooks/guard.sh', 'echo old\n');
    write(root, 'apps/cms/.codex/hooks/orphan.sh', 'echo orphan\n');
    const errors = check(root).join('\n');
    assert.match(errors, /apps\/cms\/\.claude\/skills\/vue differs from apps\/cms\/\.agents\/skills\/vue/);
    assert.match(errors, /apps\/cms\/\.codex\/hooks\/guard\.sh differs/);
    assert.match(errors, /apps\/cms\/\.codex\/hooks\/orphan\.sh has no source/);
  });

  it("sync brings an app's Claude copies and Codex hooks back in line with their sources", () => {
    const root = workspace();
    write(root, 'apps/cms/.claude/skills/vue/SKILL.md', '# vue, edited\n');
    write(root, 'apps/cms/.claude/hooks/guard.sh', 'echo guard\n');
    write(root, 'apps/cms/.codex/hooks/guard.sh', 'echo old\n');
    sync(root);
    assert.deepEqual(check(root), []);
  });
});
