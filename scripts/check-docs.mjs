#!/usr/bin/env node
// Checks every relative link and anchor in the workspace's Markdown.
//
//   node scripts/check-docs.mjs     exit 1 and list each broken link
//
// Files: README.md, GLOSSARY.md, AGENTS.md, docs/**/*.md and the Backend's Markdown (workspace#111; the CMS and the
// Storefront check their own with `docs:check`). Links inside code fences and inline code are skipped.
// A link into apps/ is checked only when that folder is on this machine (a sparse checkout may leave it out).
// Anchors follow GitHub's rules: lower case, punctuation dropped, Vietnamese letters kept, duplicates numbered.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const APP_FOLDERS = ['apps'];
const ROOT_FILES = ['README.md', 'GLOSSARY.md', 'AGENTS.md'];
// Apps whose Markdown this script checks. The others run their own `docs:check`, which also checks more than links.
const CHECKED_APPS = ['backend'];
// Folders the walk never enters: installs, build and test output, and installed skills (checked by scripts/skills.mjs).
const SKIPPED_DIRS = new Set([
  'node_modules',
  'dist',
  'coverage',
  '.next',
  '.nx',
  '.run',
  'playwright-report',
  'test-results',
]);
const SKILL_DIRS = ['.agents/skills', '.claude/skills', '.github/skills'];

// Replaces code fences and inline code with spaces, keeping line numbers.
// `inline: false` keeps inline code: a heading anchor is built from its text.
export function stripCode(text, { inline = true } = {}) {
  const lines = text.replaceAll('\r\n', '\n').split('\n');
  let fence = null;
  return lines
    .map((line) => {
      const open = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (fence) {
        if (
          open &&
          open[1][0] === fence[0] &&
          open[1].length >= fence.length &&
          !line.trim().slice(open[1].length).trim()
        )
          fence = null;
        return '';
      }
      if (open) {
        fence = open[1];
        return '';
      }
      return inline ? line.replace(/(`+)[\s\S]*?\1/g, (m) => ' '.repeat(m.length)) : line;
    })
    .join('\n');
}

// GitHub's heading anchor: rendered text, lower case, only letters, numbers, spaces, '-' and '_', spaces to '-'.
export function slug(heading) {
  const text = heading
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // links and images keep their text
    .replace(/!?\[([^\]]*)\]\[[^\]]*\]/g, '$1')
    .replace(/<[^>]+>/g, '') // HTML tags
    .replace(/[`*]/g, '');
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

// Every anchor a Markdown file defines: headings (duplicates numbered) and explicit `id`/`name` attributes.
export function anchors(text) {
  const result = new Set();
  const seen = new Map();
  for (const line of stripCode(text, { inline: false }).split('\n')) {
    const h = line.match(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/);
    if (h) {
      const base = slug(h[1]);
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      result.add(n ? `${base}-${n}` : base);
    }
    for (const m of line.matchAll(/<a\s[^>]*(?:id|name)="([^"]+)"/g)) result.add(m[1]);
  }
  return result;
}

// Every link target in a Markdown file with its line: inline links, images and reference definitions.
export function links(text) {
  const result = [];
  stripCode(text)
    .split('\n')
    .forEach((line, i) => {
      const def = line.match(/^\s{0,3}\[[^\]]+\]:\s*<?([^\s>]+)>?/);
      if (def) {
        result.push({ target: def[1], line: i + 1 });
        return;
      }
      for (const m of line.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/g))
        result.push({ target: m[1], line: i + 1 });
    });
  return result;
}

const isExternal = (target) => /^[a-z][a-z0-9+.-]*:/i.test(target);
const decode = (s) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

// Checks one file's links. `read` and `exists` let tests use an in-memory tree.
export function checkFile(
  file,
  { root, read = (f) => readFileSync(f, 'utf8'), exists = existsSync, isDir = defaultIsDir },
) {
  const text = read(file);
  const problems = [];
  const anchorCache = new Map();
  const anchorsOf = (f) => {
    if (!anchorCache.has(f)) anchorCache.set(f, anchors(read(f)));
    return anchorCache.get(f);
  };
  for (const { target, line } of links(text)) {
    if (isExternal(target)) continue;
    const hash = target.indexOf('#');
    const pathPart = decode(hash < 0 ? target : target.slice(0, hash));
    const anchor = hash < 0 ? null : decode(target.slice(hash + 1));
    const dest = pathPart ? resolve(dirname(file), pathPart) : file;
    const app = relative(root, dest).split(sep)[0];
    if (APP_FOLDERS.includes(app) && !exists(join(root, app))) continue;
    if (!exists(dest)) {
      problems.push({ file, line, target, reason: 'không có file' });
      continue;
    }
    if (
      anchor &&
      dest.endsWith('.md') &&
      !isDir(dest) &&
      !anchorsOf(dest).has(anchor.toLowerCase()) &&
      !anchorsOf(dest).has(anchor)
    ) {
      problems.push({ file, line, target, reason: `không có anchor #${anchor}` });
    }
  }
  return problems;
}

function defaultIsDir(f) {
  return statSync(f).isDirectory();
}

// The Markdown files the check covers.
export function markdownFiles(root) {
  const files = ROOT_FILES.map((f) => join(root, f)).filter((f) => existsSync(f));
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        const rel = relative(root, path).split(sep).join('/');
        if (!SKIPPED_DIRS.has(entry.name) && !SKILL_DIRS.some((d) => rel.endsWith(d))) walk(path);
      } else if (entry.name.endsWith('.md')) files.push(path);
    }
  };
  for (const dir of ['docs', ...CHECKED_APPS.map((app) => `apps/${app}`)])
    if (existsSync(join(root, dir))) walk(join(root, dir));
  return files;
}

export function checkDocs(root) {
  return markdownFiles(root).flatMap((file) => checkFile(file, { root }));
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const problems = checkDocs(root);
  for (const p of problems)
    console.error(`${relative(root, p.file).replaceAll('\\', '/')}:${p.line}: ${p.target} (${p.reason})`);
  if (problems.length) {
    console.error(`${problems.length} link gãy.`);
    process.exit(1);
  }
  console.log(`Link tài liệu: OK (${markdownFiles(root).length} file).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main();
