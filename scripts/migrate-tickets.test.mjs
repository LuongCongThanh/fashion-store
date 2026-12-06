// Test cho scripts/migrate-tickets.mjs. Chạy: node --test "scripts/*.test.mjs"
//
// Dựng một repo giả trong thư mục tạm (có git cho phần archive) rồi chuyển nó.

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, test } from 'node:test';

import { demote, migrate, rewriteLinks } from './migrate-tickets.mjs';

let repo;
let ws;
const put = (base, path, text) => {
  const file = join(base, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const read = (base, path) => readFileSync(join(base, path), 'utf8');
const T = 'docs/supporting/plan/tasks';

before(() => {
  const top = mkdtempSync(join(tmpdir(), 'migrate-tickets-'));
  repo = join(top, 'app');
  ws = join(top, 'workspace');
  // Ticket đủ 7 loại file, link ra ngoài và link giữa các file của nó.
  put(repo, `${T}/done/01-full/spec.md`, '---\nstatus: done\npr: #5\nblocked-by: []\n---\n\n# Làm đủ\n\n## Vấn đề\n\nXem [plan](plan.md) và [ADR](../../../../canonical/adr/0001-x.md).\n');
  put(repo, `${T}/done/01-full/plan.md`, '# Plan 01\n\n## Bước\n\n- Một. Xem [spec](./spec.md#vấn-đề).\n\n```md\n# không phải heading\n```\n');
  put(repo, `${T}/done/01-full/guide.md`, '# Guide\n\nBố cục.\n');
  put(repo, `${T}/done/01-full/manifest.md`, '# Manifest\n\n- `src/a.ts`\n');
  put(repo, `${T}/done/01-full/metric.md`, '# Metric\n\n| a | b |\n|---|---|\n| 1 | 2 |\n');
  put(repo, `${T}/done/01-full/report.md`, '# Report 01\n\nĐã làm.\n');
  put(repo, `${T}/done/01-full/shot.png`, 'png');
  put(repo, `${T}/done/01-full/notes.md`, '# Ghi chú\n\n![ảnh](shot.png)\n');
  // Ticket chỉ có spec.md.
  put(repo, `${T}/todo/02-only/spec.md`, '---\nstatus: todo\npr:\nblocked-by:\n  - 01-full\n---\n\n# Chỉ spec\n');
  // Ticket mở có issues/: không chuyển. Ticket đóng có issues/: gộp.
  put(repo, `${T}/todo/03-split/spec.md`, '# Cần chia\n');
  put(repo, `${T}/todo/03-split/issues/01-a.md`, '# 01: A\n\nStatus: todo\n');
  put(repo, `${T}/done/04-closed/spec.md`, '# Đã đóng\n');
  put(repo, `${T}/done/04-closed/issues/01-b.md`, '# 01: B\n\nStatus: done\n');
  // Tài liệu khác trỏ vào Ticket.
  put(repo, 'docs/supporting/plan/README.md', '| 01 | [Làm đủ](tasks/done/01-full/spec.md) | [report](tasks/done/01-full/report.md) |\n[ref]: tasks/done/04-closed/issues/01-b.md\n');
  put(repo, 'docs/canonical/adr/0001-x.md', '# ADR\n\nNguồn: [Ticket 01](../../supporting/plan/tasks/done/01-full/) và [cũ](../../supporting/archive/old/a.md).\n');
  // Archive.
  put(repo, 'docs/supporting/archive/old/a.md', '# Thiết kế cũ\n\nKhông dùng nữa.\n');
  put(repo, 'docs/supporting/archive/b.md', 'Một ghi chú không có heading.\n');
  execFileSync('git', ['init', '-q', repo]);
  execFileSync('git', ['-C', repo, '-c', 'user.email=t@t', '-c', 'user.name=t', 'add', '-A']);
  execFileSync('git', ['-C', repo, '-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-q', '-m', 'init']);
  // Workspace trỏ sang Ticket của app.
  put(ws, 'docs/phase-0.md', '[app-01]: ../../app/docs/supporting/plan/tasks/done/01-full/spec.md\n');
});

after(() => rmSync(dirname(repo), { recursive: true, force: true }));

describe('demote and rewriteLinks', () => {
  test('demote shifts headings but not lines inside a code fence', () => {
    assert.equal(demote('## A\n```\n# b\n```\n###### C', 1), '### A\n```\n# b\n```\n###### C');
  });

  test('rewriteLinks re-bases a link when its file moves up one folder', () => {
    const out = rewriteLinks('[x](../a.md) [y](https://e.com) [z](#top)', '/r/t/01', '/r/t', new Map());
    assert.equal(out, '[x](a.md) [y](https://e.com) [z](#top)');
  });
});

describe('migrate', () => {
  let summary;
  before(() => {
    const dry = migrate(repo, { archive: true, dryRun: true, log: () => {} });
    assert.ok(existsSync(join(repo, `${T}/done/01-full/spec.md`)), '--dry-run không ghi gì');
    assert.deepEqual(dry.skipped, [`${T}/todo/03-split`]);
    summary = migrate(repo, { archive: true, linkRoots: [ws], log: () => {} });
  });

  test('merges every file of a Ticket into one file, in the ADR 0008 sections', () => {
    const text = read(repo, `${T}/done/01-full.md`);
    assert.ok(text.startsWith('---\nstatus: done\npr: #5\nblocked-by: []\n---\n\n# Làm đủ\n'));
    const order = ['## Yêu cầu', '### Vấn đề', '## Kế hoạch', '### Guide (`guide.md`)', '### Manifest (`manifest.md`)', '### Plan 01 (`plan.md`)', '#### Bước', '## Kết quả', '### Report 01 (`report.md`)', '### Metric (`metric.md`)', '## Tài liệu kèm', '### Ghi chú (`notes.md`)'];
    let at = -1;
    for (const h of order) {
      const i = text.indexOf(`\n${h}\n`);
      assert.ok(i > at, `${h} ở đúng thứ tự`);
      at = i;
    }
    assert.ok(text.includes('# không phải heading'), 'code fence giữ nguyên');
    assert.ok(!existsSync(join(repo, `${T}/done/01-full`)), 'thư mục cũ đã xoá');
  });

  test('fixes links inside the merged file and to its assets', () => {
    const text = read(repo, `${T}/done/01-full.md`);
    assert.ok(text.includes('[plan](01-full.md#kế-hoạch)'));
    assert.ok(text.includes('[spec](./01-full.md#vấn-đề)'));
    assert.ok(text.includes('[ADR](../../../canonical/adr/0001-x.md)'));
    assert.ok(text.includes('![ảnh](../../assets/01-full/shot.png)'));
    assert.ok(existsSync(join(repo, 'docs/supporting/plan/assets/01-full/shot.png')));
  });

  test('fixes links from other documents, in the repository and in --links roots', () => {
    assert.equal(
      read(repo, 'docs/supporting/plan/README.md'),
      '| 01 | [Làm đủ](tasks/done/01-full.md) | [report](tasks/done/01-full.md#kết-quả) |\n[ref]: tasks/done/04-closed.md#issue\n',
    );
    assert.ok(read(repo, 'docs/canonical/adr/0001-x.md').includes('[Ticket 01](../../supporting/plan/tasks/done/01-full.md)'));
    assert.ok(read(repo, 'docs/canonical/adr/0001-x.md').includes('[cũ](../../supporting/archive/README.md)'));
    assert.equal(read(ws, 'docs/phase-0.md'), '[app-01]: ../../app/docs/supporting/plan/tasks/done/01-full.md\n');
  });

  test('keeps an open Ticket with issues/ as it is, and merges the issues of a closed one', () => {
    assert.ok(existsSync(join(repo, `${T}/todo/03-split/issues/01-a.md`)));
    const closed = read(repo, `${T}/done/04-closed.md`);
    assert.ok(closed.includes('## Issue\n\n### 01: B (`issues/01-b.md`)'));
    assert.ok(read(repo, `${T}/todo/02-only.md`).includes('blocked-by:\n  - 01-full'));
  });

  test('replaces the archive with one index that names the last commit of each file', () => {
    const index = read(repo, 'docs/supporting/archive/README.md');
    const commit = execFileSync('git', ['-C', repo, 'log', '-1', '--format=%h'], { encoding: 'utf8' }).trim();
    assert.ok(index.includes(`| \`docs/supporting/archive/old/a.md\` | \`${commit}\` | Thiết kế cũ |`));
    assert.ok(index.includes('| `docs/supporting/archive/b.md` |'));
    assert.ok(!existsSync(join(repo, 'docs/supporting/archive/old')));
    assert.equal(summary.archived, 2);
  });
});
