#!/usr/bin/env node
// Checks this machine for the Fashion Store workspace and prints OK / WARN / FAIL, with the command that fixes each FAIL.
//
//   node scripts/doctor.mjs     exit 1 when a line is FAIL
//
// Runs with plain `node`: it does not need mise to start. It only reads; it changes nothing on the machine.
// The checks are pure functions over command output, so the tests feed them fake output.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createConnection } from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const APPS = ['apps/backend', 'apps/cms', 'apps/storefront'];
const ACTIVATE = 'mise install, rồi bật mise trong shell: https://mise.jdx.dev/getting-started.html#activate-mise';

const ok = (check, message) => ({ check, level: 'OK', message });
const warn = (check, message, fix) => ({ check, level: 'WARN', message, fix });
const fail = (check, message, fix) => ({ check, level: 'FAIL', message, fix });

// ---------- parsing ----------

// The pinned versions in mise.toml's [tools] table: { node: '24', pnpm: '11.24.0', mprocs: '0.9.6' }.
export function parseMiseToml(text) {
  const pins = {};
  let inTools = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    if (/^\[.+\]$/.test(line)) {
      inTools = line === '[tools]';
      continue;
    }
    const m = inTools && line.match(/^"?([^"=]+?)"?\s*=\s*"([^"]+)"/);
    if (m) pins[m[1].split(/[:/]/).pop()] = m[2];
  }
  return pins;
}

// The first x.y.z (or x.y, or x) in a version command's output.
export function parseVersion(output) {
  return output?.match(/(\d+(?:\.\d+){0,2})/)?.[1] ?? null;
}

// True when `version` satisfies a pin: 'latest' accepts any, '24' accepts 24.x.y, '0.9.6' must match exactly.
export function satisfies(version, pin) {
  if (!version) return false;
  if (!pin || pin === 'latest') return true;
  const want = pin.split('.');
  const have = version.replace(/^v/, '').split('.');
  return want.every((part, i) => have[i] === part);
}

// ---------- checks ----------

// A tool must be on PATH and match its pin. `output` is its `--version` output, or null when it did not run.
export function checkTool(name, output, pin) {
  const check = `${name} trong PATH`;
  if (output === null) return fail(check, `không thấy \`${name}\``, ACTIVATE);
  const version = parseVersion(output);
  if (!satisfies(version, pin))
    return fail(check, `${name} ${version ?? '?'}, cần ${pin}`, `mise install ${name}@${pin}`);
  return ok(check, `${name} ${version}`);
}

// The Node a repository runs must match its .nvmrc.
export function checkNode(repo, nvmrc, output) {
  const check = `Node của ${repo}`;
  if (!nvmrc) return warn(check, 'không có .nvmrc');
  const want = nvmrc.trim().replace(/^v/, '');
  if (output === null) return fail(check, 'không chạy được `node`', ACTIVATE);
  const version = parseVersion(output);
  if (!satisfies(version, want))
    return fail(check, `Node ${version}, .nvmrc cần ${want}`, `cd ${repo} && mise install (mise đọc .nvmrc)`);
  return ok(check, `Node ${version}`);
}

// `gh auth status` exits 0 when logged in.
export function checkGhAuth(loggedIn) {
  return loggedIn
    ? ok('gh đã đăng nhập', 'đã đăng nhập')
    : fail('gh đã đăng nhập', 'chưa đăng nhập GitHub CLI', 'gh auth login');
}

// An app folder must be in the checkout; the branch and the app's uncommitted changes are reported.
export function checkRepo(repo, { present, branch, porcelain }) {
  const check = `Repo ${repo}`;
  if (!present) return fail(check, 'không có trong checkout', `git checkout HEAD -- ${repo}`);
  const changes = (porcelain ?? '').split('\n').filter(Boolean).length;
  const where = `branch ${branch || '?'}`;
  return changes ? warn(check, `${where}, ${changes} file chưa commit`) : ok(check, `${where}, sạch`);
}

// Windows: without symlinks an app's skill links in `.claude/skills` are plain files, so Claude Code misses those skills.
export function checkSymlinks(repo, value) {
  const check = `core.symlinks của ${repo}`;
  if (value?.trim() === 'true') return ok(check, 'true');
  return fail(
    check,
    `${value?.trim() || 'chưa đặt'}: link skill trong repo sẽ thành file thường`,
    `git -C ${repo} config core.symlinks true && git -C ${repo} checkout -- .`,
  );
}

// Windows: Developer Mode lets git create symlinks without admin rights. `output` is from `reg query`.
export function checkDeveloperMode(output) {
  const check = 'Windows Developer Mode';
  if (output && /AllowDevelopmentWithoutDevLicense\s+REG_DWORD\s+0x1\b/i.test(output)) return ok(check, 'bật');
  return fail(
    check,
    'tắt: git không tạo được symlink, link skill trong repo sẽ thành file thường',
    'Settings > System > For developers > Developer Mode: On',
  );
}

// A local service answering on its port. PostgreSQL is required; Redis and Mailpit only warn.
export function checkPort(name, port, open, required) {
  const check = `${name} (cổng ${port})`;
  if (open) return ok(check, 'đang chạy');
  const fix = required ? `khởi động ${name} trên máy (xem README, "PostgreSQL")` : 'docker compose up -d';
  return required ? fail(check, 'không trả lời', fix) : warn(check, 'không trả lời', fix);
}

// The PostgreSQL port the Backend uses, from DATABASE_URL in its env file.
export function postgresPort(envText) {
  const url = envText?.match(/^DATABASE_URL\s*=\s*"?([^"\s]+)/m)?.[1];
  return Number(url?.match(/@[^:/]+:(\d+)\//)?.[1] ?? 5432);
}

// ---------- rendering ----------

export function render(results) {
  const width = Math.max(...results.map((r) => r.check.length));
  const lines = results.map((r) => {
    const line = `${r.level.padEnd(4)}  ${r.check.padEnd(width)}  ${r.message}`;
    return r.fix && r.level !== 'OK' ? `${line}\n      sửa: ${r.fix}` : line;
  });
  const count = (level) => results.filter((r) => r.level === level).length;
  lines.push('', `${count('OK')} OK · ${count('WARN')} WARN · ${count('FAIL')} FAIL`);
  return lines.join('\n');
}

// ---------- running ----------

function run(cmd, args, cwd) {
  try {
    return execFileSync(cmd, args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 10_000,
      shell: process.platform === 'win32',
    });
  } catch {
    return null;
  }
}

function portOpen(port) {
  return new Promise((done) => {
    const socket = createConnection({ host: '127.0.0.1', port });
    const end = (value) => {
      socket.destroy();
      done(value);
    };
    socket.setTimeout(1000, () => end(false));
    socket.once('connect', () => end(true));
    socket.once('error', () => end(false));
  });
}

async function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const read = (path) => (existsSync(join(root, path)) ? readFileSync(join(root, path), 'utf8') : null);
  const pins = parseMiseToml(read('mise.toml') ?? '');
  const windows = process.platform === 'win32';
  const results = [];

  results.push(checkTool('mise', run('mise', ['--version']), 'latest'));
  for (const tool of ['mprocs', 'pnpm']) results.push(checkTool(tool, run(tool, ['--version']), pins[tool]));
  results.push(checkTool('gh', run('gh', ['--version']), 'latest'));
  results.push(checkGhAuth(run('gh', ['auth', 'status']) !== null));

  for (const repo of APPS) {
    const dir = join(root, repo);
    const present = existsSync(dir);
    results.push(
      checkRepo(repo, {
        present,
        branch: present ? run('git', ['-C', dir, 'branch', '--show-current'])?.trim() : null,
        porcelain: present ? run('git', ['-C', dir, 'status', '--porcelain', '--', '.']) : null,
      }),
    );
    if (!present) continue;
    results.push(checkNode(repo, read(`${repo}/.nvmrc`), run('node', ['--version'], dir)));
    if (windows) results.push(checkSymlinks(repo, run('git', ['-C', dir, 'config', '--get', 'core.symlinks'])));
  }
  if (windows) {
    results.push(
      checkDeveloperMode(
        run('reg', [
          'query',
          'HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\AppModelUnlock',
          '/v',
          'AllowDevelopmentWithoutDevLicense',
        ]),
      ),
    );
  }

  const pg = postgresPort(read('apps/backend/.env') ?? read('apps/backend/.env.example'));
  results.push(checkPort('PostgreSQL', pg, await portOpen(pg), true));
  results.push(checkPort('Redis', 6379, await portOpen(6379), false));
  results.push(checkPort('Mailpit', 1025, await portOpen(1025), false));

  console.log(render(results));
  if (results.some((r) => r.level === 'FAIL')) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await main();
