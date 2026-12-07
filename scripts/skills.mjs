#!/usr/bin/env node
// The skills every app uses live once at the root (workspace#21), one copy per agent:
// `.agents/skills` is the source (Codex), `.claude/skills` (Claude Code) and `.github/skills` (Copilot) are copies.
// Skills only one app uses stay in that app. Plain copies, not symlinks, so a Windows checkout works.
//
//   node scripts/skills.mjs check   mirrors match the source, the lockfile lists every skill, no app holds a copy
//   node scripts/skills.mjs sync    copy the source over both mirrors
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SOURCE = '.agents/skills';
export const MIRRORS = ['.claude/skills', '.github/skills'];
const AGENT_DIRS = [SOURCE, ...MIRRORS];
const APPS = 'apps';

function skillNames(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() || entry.isSymbolicLink())
    .map((entry) => entry.name)
    .sort();
}

/** Every file under a skill folder, path with `/` and its content, so a Windows checkout compares the same. */
function files(dir, base = dir) {
  const out = new Map();
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (statSync(path).isDirectory()) for (const [name, body] of files(path, base)) out.set(name, body);
    else out.set(relative(base, path).split(sep).join('/'), readFileSync(path));
  }
  return out;
}

function sameTree(left, right) {
  const a = files(left);
  const b = files(right);
  if (a.size !== b.size) return false;
  for (const [name, body] of a) if (!b.has(name) || !b.get(name).equals(body)) return false;
  return true;
}

export function check(root) {
  const errors = [];
  const names = skillNames(join(root, SOURCE));
  if (names.length === 0) errors.push(`${SOURCE} has no skills`);

  for (const mirror of MIRRORS) {
    const present = skillNames(join(root, mirror));
    for (const name of names) {
      if (!present.includes(name)) errors.push(`${mirror}/${name} is missing; run node scripts/skills.mjs sync`);
      else if (!sameTree(join(root, SOURCE, name), join(root, mirror, name)))
        errors.push(`${mirror}/${name} differs from ${SOURCE}/${name}; run node scripts/skills.mjs sync`);
    }
    for (const name of present) if (!names.includes(name)) errors.push(`${mirror}/${name} has no source in ${SOURCE}`);
  }

  const lockPath = join(root, 'skills-lock.json');
  const locked = existsSync(lockPath) ? Object.keys(JSON.parse(readFileSync(lockPath, 'utf8')).skills ?? {}) : [];
  for (const name of names) if (!locked.includes(name)) errors.push(`skills-lock.json does not list ${name}`);
  for (const name of locked) if (!names.includes(name)) errors.push(`skills-lock.json lists ${name}, which is not in ${SOURCE}`);

  for (const app of skillNames(join(root, APPS))) {
    for (const dir of AGENT_DIRS) {
      for (const name of skillNames(join(root, APPS, app, dir))) {
        if (names.includes(name)) errors.push(`${APPS}/${app}/${dir}/${name} duplicates the root skill; delete it`);
      }
    }
    const appLock = join(root, APPS, app, 'skills-lock.json');
    if (existsSync(appLock)) {
      for (const name of Object.keys(JSON.parse(readFileSync(appLock, 'utf8')).skills ?? {})) {
        if (names.includes(name)) errors.push(`${APPS}/${app}/skills-lock.json lists the root skill ${name}`);
      }
    }
  }
  return errors;
}

export function sync(root) {
  const names = skillNames(join(root, SOURCE));
  for (const mirror of MIRRORS) {
    for (const name of skillNames(join(root, mirror))) rmSync(join(root, mirror, name), { recursive: true, force: true });
    for (const name of names) cpSync(join(root, SOURCE, name), join(root, mirror, name), { recursive: true, dereference: true });
  }
  return names;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const command = process.argv[2];
  if (command === 'sync') {
    console.log(`Copied ${sync(root).length} skills from ${SOURCE} to ${MIRRORS.join(' and ')}.`);
  } else if (command === 'check') {
    const errors = check(root);
    for (const error of errors) console.error(error);
    if (errors.length > 0) process.exit(1);
    console.log('Root skills: one copy per agent, mirrors match, no app holds a copy.');
  } else {
    console.error('Usage: node scripts/skills.mjs check|sync');
    process.exit(64);
  }
}
