// Tests for scripts/check-docs.mjs. Run: node --test "scripts/*.test.mjs"

import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, test } from 'node:test';

import { anchors, checkDocs, links, markdownFiles, slug, stripCode } from './check-docs.mjs';

describe('slug (GitHub anchors)', () => {
  test('lower case, punctuation dropped, spaces to hyphens', () => {
    assert.equal(slug('Execution plan'), 'execution-plan');
    assert.equal(slug('1. Trạng thái'), '1-trạng-thái');
    assert.equal(slug('Phase 1 — Catalog Features'), 'phase-1--catalog-features');
    assert.equal(slug('What `audit.mjs` does?'), 'what-auditmjs-does');
  });
  test('keeps Vietnamese letters and underscores', () => {
    assert.equal(slug('Thứ tự thực hiện'), 'thứ-tự-thực-hiện');
    assert.equal(slug('ĐANG ĐÓNG GÓI'), 'đang-đóng-gói');
    assert.equal(slug('snake_case name'), 'snake_case-name');
  });
  test('links keep their text', () => {
    assert.equal(slug('[Phase 0](phases/phase-0.md) exit'), 'phase-0-exit');
  });
});

describe('anchors', () => {
  test('numbers duplicate headings and reads explicit ids', () => {
    const a = anchors('# Notes\n\n## Notes\n\n## Notes\n\n<a id="custom"></a>\n```\n# not a heading\n```\n');
    assert.deepEqual([...a].sort(), ['custom', 'notes', 'notes-1', 'notes-2']);
  });

  test('keeps the text of inline code in a heading', () => {
    const a = anchors('#### `carts`\n\n### 4.1. Header `X-Client-Surface`\n');
    assert.deepEqual([...a].sort(), ['41-header-x-client-surface', 'carts']);
  });
});

describe('links and stripCode', () => {
  test('inline links, images and reference definitions', () => {
    const found = links('See [a](a.md) and ![img](i.png "title").\n\n[ref]: docs/b.md#x\n');
    assert.deepEqual(found, [
      { target: 'a.md', line: 1 },
      { target: 'i.png', line: 1 },
      { target: 'docs/b.md#x', line: 3 },
    ]);
  });
  test('links inside code fences and inline code are skipped', () => {
    const text = 'x `[a](a.md)` y\n```md\n[b](b.md)\n```\n~~~\n[c](c.md)\n~~~\n[d](d.md)\n';
    assert.deepEqual(links(text), [{ target: 'd.md', line: 8 }]);
    assert.equal(stripCode(text).split('\n').length, text.split('\n').length);
  });
});

describe('checkDocs on a fake workspace', () => {
  let root;
  const write = (path, text) => {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
  };

  before(() => {
    root = mkdtempSync(join(tmpdir(), 'check-docs-'));
    write(
      'README.md',
      '# Workspace\n\n## Hằng ngày\n\n[plan](docs/plan.md#thứ-tự-thực-hiện)\n[self](#hằng-ngày)\n[web](https://example.com/x)\n',
    );
    write('GLOSSARY.md', '# Glossary\n\n[Backend docs](apps/backend/docs/README.md)\n');
    write('docs/plan.md', '# Plan\n\n## Thứ tự thực hiện\n\n[folder](adr/)\n[encoded](adr/0001%20x.md)\n');
    write('docs/adr/0001 x.md', '# ADR\n');
    write('notes/ignored.md', '[gone](nowhere.md)\n');
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  test('covers README, GLOSSARY, AGENTS and docs/**, nothing else', () => {
    const files = markdownFiles(root).map((f) => f.slice(root.length + 1).replaceAll('\\', '/'));
    assert.deepEqual(files.sort(), ['GLOSSARY.md', 'README.md', 'docs/adr/0001 x.md', 'docs/plan.md']);
  });

  test("covers the Backend's Markdown, not its skills, build output or the other apps", () => {
    write('apps/backend/README.md', '# Backend\n');
    write('apps/backend/.claude/skills/x/SKILL.md', '[gone](nowhere.md)\n');
    write('apps/backend/node_modules/p/README.md', '[gone](nowhere.md)\n');
    write('apps/cms/README.md', '[gone](nowhere.md)\n');
    try {
      const files = markdownFiles(root).map((f) => f.slice(root.length + 1).replaceAll('\\', '/'));
      assert.ok(files.includes('apps/backend/README.md'));
      assert.deepEqual(
        files.filter((f) => f.startsWith('apps/') && f !== 'apps/backend/README.md'),
        [],
      );
    } finally {
      rmSync(join(root, 'apps'), { recursive: true });
    }
  });

  test('a clean tree reports nothing; app folders not on the machine are skipped', () => {
    assert.deepEqual(checkDocs(root), []);
  });

  test('reports exactly one broken link and one broken anchor', () => {
    write('docs/broken.md', '# Broken\n\n[a](plan.md#không-có)\n[b](missing.md)\n[c](plan.md#plan)\n');
    try {
      const problems = checkDocs(root).map((p) => `${p.line} ${p.target} ${p.reason}`);
      assert.deepEqual(problems, ['3 plan.md#không-có không có anchor #không-có', '4 missing.md không có file']);
    } finally {
      rmSync(join(root, 'docs/broken.md'));
    }
  });

  test('links into an app folder are checked once the folder exists', () => {
    mkdirSync(join(root, 'apps'));
    try {
      assert.deepEqual(
        checkDocs(root).map((p) => p.target),
        ['apps/backend/docs/README.md'],
      );
    } finally {
      rmSync(join(root, 'apps'), { recursive: true });
    }
  });
});
