// Tests for scripts/doctor.mjs: every check runs on fake command output, never on the real machine.
// Run: node --test "scripts/*.test.mjs"

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import {
  checkDeveloperMode,
  checkGhAuth,
  checkNode,
  checkPort,
  checkRepo,
  checkSymlinks,
  checkTool,
  parseMiseToml,
  parseVersion,
  postgresPort,
  render,
  satisfies,
} from './doctor.mjs';

describe('parsing', () => {
  test('mise.toml pins, keyed by the tool name without its backend', () => {
    const toml = [
      '# comment',
      '[tools]',
      'node = "24"',
      'pnpm = "11.24.0"',
      '"github:alajmo/mani" = "latest"',
      '"github:pvolok/mprocs" = "0.9.6"  # note',
      '',
      '[settings]',
      'idiomatic_version_file_enable_tools = ["node"]',
    ].join('\n');
    assert.deepEqual(parseMiseToml(toml), { node: '24', pnpm: '11.24.0', mani: 'latest', mprocs: '0.9.6' });
  });
  test('version from typical --version output', () => {
    assert.equal(parseVersion('v24.22.2\n'), '24.22.2');
    assert.equal(parseVersion('mprocs 0.9.6'), '0.9.6');
    assert.equal(parseVersion('gh version 2.46.0 (2026-06-18)'), '2.46.0');
    assert.equal(parseVersion('2026.11.15 linux-x64 (2026-11-29)'), '2026.11.15');
    assert.equal(parseVersion(null), null);
  });
  test('pins: latest, major only, exact', () => {
    assert.equal(satisfies('1.2.3', 'latest'), true);
    assert.equal(satisfies('24.22.2', '24'), true);
    assert.equal(satisfies('22.1.0', '24'), false);
    assert.equal(satisfies('0.9.6', '0.9.6'), true);
    assert.equal(satisfies('0.10.0', '0.9.6'), false);
    assert.equal(satisfies(null, 'latest'), false);
  });
  test('PostgreSQL port from DATABASE_URL, 5432 by default', () => {
    assert.equal(postgresPort('DATABASE_URL=postgresql://u:p@localhost:5433/db'), 5433);
    assert.equal(postgresPort('DATABASE_URL="postgresql://u:p@localhost:5432/db?schema=public"'), 5432);
    assert.equal(postgresPort(null), 5432);
  });
});

describe('tools', () => {
  test('missing from PATH fails with the mise fix', () => {
    const r = checkTool('mani', null, 'latest');
    assert.equal(r.level, 'FAIL');
    assert.match(r.fix, /mise install/);
  });
  test('wrong pinned version fails with the exact install command', () => {
    const r = checkTool('pnpm', '12.18.0\n', '11.24.0');
    assert.equal(r.level, 'FAIL');
    assert.equal(r.fix, 'mise install pnpm@11.24.0');
  });
  test('pinned version passes', () => {
    assert.equal(checkTool('mprocs', 'mprocs 0.9.6', '0.9.6').level, 'OK');
  });
  test('gh login', () => {
    assert.equal(checkGhAuth(true).level, 'OK');
    assert.deepEqual([checkGhAuth(false).level, checkGhAuth(false).fix], ['FAIL', 'gh auth login']);
  });
});

describe('repositories', () => {
  test('Node must match .nvmrc', () => {
    assert.equal(checkNode('be-demo', '24\n', 'v24.22.2').level, 'OK');
    const r = checkNode('cms', '22\n', 'v24.22.2');
    assert.equal(r.level, 'FAIL');
    assert.match(r.message, /Node 24\.22\.2, \.nvmrc cần 22/);
    assert.equal(checkNode('cms', null, 'v24.0.0').level, 'WARN');
  });
  test('not cloned fails; uncommitted changes warn; clean is OK', () => {
    assert.equal(checkRepo('cms', { cloned: false }).fix, 'mise exec -- mani sync');
    const dirty = checkRepo('cms', { cloned: true, branch: 'dev', porcelain: ' M a\n?? b\n' });
    assert.deepEqual([dirty.level, dirty.message], ['WARN', 'branch dev, 2 file chưa commit']);
    assert.equal(checkRepo('cms', { cloned: true, branch: 'dev', porcelain: '' }).level, 'OK');
  });
});

describe('Windows', () => {
  test('core.symlinks=false names the Backend hook that fails and the fix', () => {
    const r = checkSymlinks('apps/backend', 'false\n');
    assert.equal(r.level, 'FAIL');
    assert.match(r.message, /false: hook pre-commit `agents:check` của Backend sẽ fail/);
    assert.match(r.fix, /git -C apps\/backend config core.symlinks true/);
    assert.equal(checkSymlinks('cms', null).level, 'FAIL');
    assert.equal(checkSymlinks('cms', 'true\n').level, 'OK');
  });
  test('Developer Mode from reg query output', () => {
    const on = '\r\nHKEY_LOCAL_MACHINE\\...\\AppModelUnlock\r\n    AllowDevelopmentWithoutDevLicense    REG_DWORD    0x1\r\n';
    const off = on.replace('0x1', '0x0');
    assert.equal(checkDeveloperMode(on).level, 'OK');
    assert.equal(checkDeveloperMode(off).level, 'FAIL');
    assert.equal(checkDeveloperMode(null).level, 'FAIL'); // key absent: reg query exits 1
    assert.match(checkDeveloperMode(off).fix, /Developer Mode: On/);
  });
});

describe('services', () => {
  test('PostgreSQL down fails, Redis and Mailpit down only warn', () => {
    assert.equal(checkPort('PostgreSQL', 5432, false, true).level, 'FAIL');
    assert.equal(checkPort('Redis', 6379, false, false).level, 'WARN');
    assert.equal(checkPort('Redis', 6379, false, false).fix, 'docker compose up -d');
    assert.equal(checkPort('Mailpit', 1025, true, false).level, 'OK');
  });
});

describe('render', () => {
  test('one line per check, fix under each non-OK line, totals last', () => {
    const out = render([checkGhAuth(true), checkTool('mani', null, 'latest'), checkPort('Redis', 6379, false, false)]);
    const lines = out.split('\n');
    assert.match(lines[0], /^OK {4}gh đã đăng nhập/);
    assert.match(lines[1], /^FAIL {2}mani trong PATH/);
    assert.match(lines[2], /^ {6}sửa: mise install/);
    assert.match(lines[3], /^WARN {2}Redis/);
    assert.equal(lines.at(-1), '1 OK · 1 WARN · 1 FAIL');
  });
});
