#!/usr/bin/env node
// The skills every app uses live once at the root (workspace#21), one copy per agent:
// `.agents/skills` is the source (Codex), `.claude/skills` (Claude Code) and `.github/skills` (Copilot) are copies.
// Skills only one app uses stay in that app: its `.agents/skills` is the source, and a skill its `.claude/skills`
// also holds (a copy or a symlink) must match it. Its `.codex/hooks` copies the hooks of the same name in
// `.claude/hooks`. This replaces the Backend's own sync script (workspace#111).
// Root copies are plain files, not symlinks, so a Windows checkout works; an app symlink checked out without
// symlink support is a plain file and is skipped.
//
//   node scripts/skills.mjs check   mirrors match the source, the lockfile lists every skill, no app holds a copy
//   node scripts/skills.mjs sync    copy the source over every mirror
import { copyFileSync, cpSync, existsSync, lstatSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SOURCE = '.agents/skills';
export const MIRRORS = ['.claude/skills', '.github/skills'];
const AGENT_DIRS = [SOURCE, ...MIRRORS];
const APPS = 'apps';
const APP_SOURCE = '.agents/skills';
const APP_MIRROR = '.claude/skills';
const HOOK_SOURCE = '.claude/hooks';
const HOOK_MIRROR = '.codex/hooks';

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
  for (const name of locked)
    if (!names.includes(name)) errors.push(`skills-lock.json lists ${name}, which is not in ${SOURCE}`);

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
  errors.push(...checkApps(root));
  return errors;
}

/** An app's mirrored skills: those in both its source and its Claude folder. */
function appSkillPairs(root, app) {
  const source = join(root, APPS, app, APP_SOURCE);
  const mirror = join(root, APPS, app, APP_MIRROR);
  const names = skillNames(source);
  return skillNames(mirror)
    .filter((name) => names.includes(name))
    .map((name) => ({
      name,
      source: join(source, name),
      mirror: join(mirror, name),
      link: lstatSync(join(mirror, name)).isSymbolicLink(),
    }));
}

function hookFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
}

export function checkApps(root) {
  const errors = [];
  for (const app of skillNames(join(root, APPS))) {
    const at = `${APPS}/${app}`;
    for (const { name, source, mirror } of appSkillPairs(root, app)) {
      if (!sameTree(source, mirror))
        errors.push(
          `${at}/${APP_MIRROR}/${name} differs from ${at}/${APP_SOURCE}/${name}; run node scripts/skills.mjs sync`,
        );
    }
    const hooks = hookFiles(join(root, APPS, app, HOOK_SOURCE));
    for (const name of hookFiles(join(root, APPS, app, HOOK_MIRROR))) {
      if (!hooks.includes(name)) errors.push(`${at}/${HOOK_MIRROR}/${name} has no source in ${at}/${HOOK_SOURCE}`);
      else if (
        !readFileSync(join(root, APPS, app, HOOK_SOURCE, name)).equals(
          readFileSync(join(root, APPS, app, HOOK_MIRROR, name)),
        )
      )
        errors.push(
          `${at}/${HOOK_MIRROR}/${name} differs from ${at}/${HOOK_SOURCE}/${name}; run node scripts/skills.mjs sync`,
        );
    }
  }
  return errors;
}

function syncApps(root) {
  for (const app of skillNames(join(root, APPS))) {
    for (const { source, mirror, link } of appSkillPairs(root, app)) {
      if (link) continue; // a symlink already shows the source
      rmSync(mirror, { recursive: true, force: true });
      cpSync(source, mirror, { recursive: true, dereference: true });
    }
    const hooks = hookFiles(join(root, APPS, app, HOOK_SOURCE));
    for (const name of hookFiles(join(root, APPS, app, HOOK_MIRROR))) {
      if (hooks.includes(name))
        copyFileSync(join(root, APPS, app, HOOK_SOURCE, name), join(root, APPS, app, HOOK_MIRROR, name));
    }
  }
}

export function sync(root) {
  const names = skillNames(join(root, SOURCE));
  for (const mirror of MIRRORS) {
    for (const name of skillNames(join(root, mirror)))
      rmSync(join(root, mirror, name), { recursive: true, force: true });
    for (const name of names)
      cpSync(join(root, SOURCE, name), join(root, mirror, name), { recursive: true, dereference: true });
  }
  syncApps(root);
  return names;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const command = process.argv[2];
  if (command === 'sync') {
    console.log(
      `Copied ${sync(root).length} skills from ${SOURCE} to ${MIRRORS.join(' and ')}, and every app's mirrored skills and Codex hooks.`,
    );
  } else if (command === 'check') {
    const errors = check(root);
    for (const error of errors) console.error(error);
    if (errors.length > 0) process.exit(1);
    console.log(
      'Skills: one copy per agent at the root, no app holds a root skill, app mirrors and Codex hooks match.',
    );
  } else {
    console.error('Usage: node scripts/skills.mjs check|sync');
    process.exit(64);
  }
}
