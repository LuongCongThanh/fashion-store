#!/usr/bin/env node
// Chuyển Ticket kiểu thư mục sang Ticket một file, và xoá archive (ADR 0008).
//
//   node scripts/migrate-tickets.mjs <repoRoot> [--archive] [--dry-run] [--links <root>...]
//
// - Mỗi thư mục `tasks/<todo|done|wontfix>/NN-slug/` thành `NN-slug.md`: frontmatter và H1 của `spec.md`,
//   thân `spec.md` vào `## Yêu cầu`, `guide.md`/`manifest.md`/`plan.md` vào `## Kế hoạch`,
//   `report.md`/`metric.md` vào `## Kết quả`, file `.md` khác vào `## Tài liệu kèm`. Không viết lại câu chữ.
// - Ticket có `issues/` không được chuyển: script liệt kê để người chia thành nhiều Ticket.
// - File không phải Markdown dời sang `plan/assets/NN-slug/`.
// - `--archive`: xoá `docs/supporting/archive/` (hoặc `docs/archive/`), viết `archive/README.md` kèm commit.
// - Link tương đối tới file cũ được sửa trong repo và trong mọi `--links <root>` (ví dụ workspace).
// - `--dry-run`: chỉ in kế hoạch.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const PLAN_FILES = ['guide.md', 'manifest.md', 'plan.md'];
const RESULT_FILES = ['report.md', 'metric.md'];
const SECTION = { spec: 'yêu-cầu', plan: 'kế-hoạch', result: 'kết-quả', other: 'tài-liệu-kèm', issue: 'issue' };
const SKIP_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'coverage']);

const toPosix = (p) => p.split(sep).join('/');

export function planDir(repoRoot) {
  const moved = join(repoRoot, 'docs/supporting/plan');
  return existsSync(moved) ? moved : join(repoRoot, 'docs/plan');
}

function archiveDir(repoRoot) {
  for (const d of ['docs/supporting/archive', 'docs/archive']) if (existsSync(join(repoRoot, d))) return join(repoRoot, d);
  return null;
}

function walk(dir, keep = () => true, out = []) {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, keep, out);
    else if (keep(p)) out.push(p);
  }
  return out;
}

// Mỗi thư mục Ticket: { dir, name, md: [file], assets: [file], issues: bool }.
export function findTickets(repoRoot) {
  const tasks = join(planDir(repoRoot), 'tasks');
  const tickets = [];
  for (const state of ['todo', 'done', 'wontfix']) {
    const base = join(tasks, state);
    if (!existsSync(base)) continue;
    for (const name of readdirSync(base).sort()) {
      const dir = join(base, name);
      if (!statSync(dir).isDirectory()) continue;
      const files = walk(dir);
      const issueDir = join(dir, 'issues');
      tickets.push({
        dir,
        name,
        state,
        issues: existsSync(issueDir),
        md: files.filter((f) => f.endsWith('.md') && dirname(f) === dir),
        issueFiles: files.filter((f) => f.endsWith('.md') && dirname(f) === issueDir).sort(),
        assets: files.filter((f) => !f.endsWith('.md')),
      });
    }
  }
  return tickets;
}

// ---------- Markdown ----------

// Chạy `fn` trên từng dòng ngoài code fence.
function mapOutsideFences(text, fn) {
  let fence = null;
  return text
    .split('\n')
    .map((line) => {
      const m = line.match(/^\s*(```+|~~~+)/);
      if (m) {
        if (!fence) fence = m[1][0];
        else if (m[1][0] === fence) fence = null;
        return line;
      }
      return fence ? line : fn(line);
    })
    .join('\n');
}

export function demote(text, by) {
  return mapOutsideFences(text, (line) => line.replace(/^(#{1,6})(\s)/, (_, h, s) => '#'.repeat(Math.min(6, h.length + by)) + s));
}

export function splitFrontmatter(text) {
  const m = text.match(/^---\n[\s\S]*?\n---\n?/);
  return m ? { fm: m[0].trimEnd(), body: text.slice(m[0].length) } : { fm: null, body: text };
}

function takeH1(body) {
  const m = body.match(/^#\s+(.+)$/m);
  if (!m) return { h1: null, rest: body };
  return { h1: m[1].trim(), rest: body.replace(m[0], '') };
}

const trimBlank = (s) => s.replace(/^\s*\n/, '').replace(/\s+$/, '');

// Sửa link tương đối trong `text`: đích tính từ `fromDir`, viết lại tương đối với `toDir`, qua `map` (đích cũ → mới).
export function rewriteLinks(text, fromDir, toDir, map) {
  const fix = (target) => {
    if (/^([a-z]+:|#|\/|<)/i.test(target)) return target;
    const [pathPart, anchor] = target.split('#');
    if (!pathPart) return target;
    let abs = resolve(fromDir, decodeURI(pathPart));
    let defaultAnchor = null;
    const hit = map.get(abs) ?? map.get(abs.replace(/[\\/]$/, ''));
    if (hit) {
      abs = hit.file;
      defaultAnchor = hit.anchor;
    } else if (fromDir === toDir) return target;
    let rel = toPosix(relative(toDir, abs)) || basename(abs);
    if (!rel.startsWith('.') && !rel.startsWith('/') && pathPart.startsWith('./')) rel = `./${rel}`;
    const a = anchor ?? defaultAnchor;
    return a ? `${rel}#${a}` : rel;
  };
  return mapOutsideFences(text, (line) =>
    line
      .replace(/(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (_, a, t, b) => a + fix(t) + b)
      .replace(/^(\s*\[[^\]]+\]:\s*)(\S+)/, (_, a, t) => a + fix(t)),
  );
}

// ---------- một Ticket ----------

function kindOf(file) {
  const n = basename(file);
  if (n === 'spec.md') return 'spec';
  if (PLAN_FILES.includes(n)) return 'plan';
  if (RESULT_FILES.includes(n)) return 'result';
  return 'other';
}

// Ghép các file của một Ticket thành nội dung một file. `read(file)` trả nội dung đã sửa link.
export function mergeTicket(ticket, read) {
  const order = (f) => {
    const n = basename(f);
    const all = ['spec.md', ...PLAN_FILES, ...RESULT_FILES];
    return all.includes(n) ? all.indexOf(n) : 100;
  };
  const files = [...ticket.md].sort((a, b) => order(a) - order(b) || a.localeCompare(b));
  const spec = files.find((f) => kindOf(f) === 'spec');
  let fm = null;
  let title = ticket.name;
  let specBody = '';
  if (spec) {
    const parts = splitFrontmatter(read(spec));
    fm = parts.fm;
    const { h1, rest } = takeH1(parts.body);
    if (h1) title = h1;
    specBody = trimBlank(demote(rest, 1));
  }
  const sections = { plan: [], result: [], other: [] };
  for (const f of files) {
    const kind = kindOf(f);
    if (kind === 'spec') continue;
    const { body } = splitFrontmatter(read(f));
    const { h1, rest } = takeH1(body);
    const head = h1 ? `### ${h1} (\`${basename(f)}\`)` : `### \`${basename(f)}\``;
    sections[kind].push(`${head}\n\n${trimBlank(demote(rest, 2))}`);
  }
  const issues = (ticket.issueFiles ?? []).map((f) => {
    const { body } = splitFrontmatter(read(f));
    const { h1, rest } = takeH1(body);
    return `### ${h1 ?? basename(f, '.md')} (\`issues/${basename(f)}\`)\n\n${trimBlank(demote(rest, 2))}`;
  });
  const out = [];
  if (fm) out.push(fm, '');
  out.push(`# ${title}`, '');
  if (specBody) out.push('## Yêu cầu', '', specBody, '');
  if (sections.plan.length) out.push('## Kế hoạch', '', sections.plan.join('\n\n'), '');
  if (sections.result.length) out.push('## Kết quả', '', sections.result.join('\n\n'), '');
  if (issues.length) out.push('## Issue', '', issues.join('\n\n'), '');
  if (sections.other.length) out.push('## Tài liệu kèm', '', sections.other.join('\n\n'), '');
  return `${out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

// ---------- archive ----------

function gitLastCommit(repoRoot, file) {
  try {
    return execFileSync('git', ['-C', repoRoot, 'log', '-1', '--format=%h', '--', relative(repoRoot, file)], { encoding: 'utf8' }).trim() || '?';
  } catch {
    return '?';
  }
}

function describe(file) {
  if (!file.endsWith('.md')) return 'File không phải Markdown';
  const { body } = splitFrontmatter(readFileSync(file, 'utf8'));
  const h1 = body.match(/^#\s+(.+)$/m)?.[1];
  return (h1 ?? body.trim().split('\n')[0] ?? '').replace(/\|/g, '\\|').trim();
}

export function archiveIndex(repoRoot, files) {
  const rows = files.map((f) => `| \`${toPosix(relative(repoRoot, f))}\` | \`${gitLastCommit(repoRoot, f)}\` | ${describe(f)} |`);
  return [
    '# Tài liệu đã xoá',
    '',
    '> **Tài liệu bổ trợ**: chỉ tham khảo, không phải luật.',
    '',
    'Tài liệu không còn áp dụng được xoá khỏi cây (ADR 0008 của workspace). Mỗi dòng là path cũ và commit cuối còn file đó. Xem lại bằng `git show <commit>:<path>`.',
    '',
    '| Path | Commit | Nội dung |',
    '|---|---|---|',
    ...rows,
    '',
  ].join('\n');
}

// ---------- chạy ----------

export function migrate(repoRoot, { archive = false, dryRun = false, linkRoots = [], log = console.log } = {}) {
  repoRoot = resolve(repoRoot);
  const plan = planDir(repoRoot);
  const tickets = findTickets(repoRoot);
  // Ticket đang mở có issues/ phải được người chia; Ticket đã đóng thì gộp issue vào mục `## Issue`.
  const convert = tickets.filter((t) => !t.issues || t.state !== 'todo');
  const skipped = tickets.filter((t) => t.issues && t.state === 'todo');
  const map = new Map();
  const moves = [];
  for (const t of convert) {
    const file = `${t.dir}.md`;
    map.set(t.dir, { file, anchor: null });
    for (const f of t.md) map.set(f, { file, anchor: kindOf(f) === 'spec' ? null : SECTION[kindOf(f)] });
    for (const f of t.issueFiles) map.set(f, { file, anchor: SECTION.issue });
    if (t.issues) map.set(join(t.dir, 'issues'), { file, anchor: SECTION.issue });
    for (const a of t.assets) {
      if (basename(a) === '.gitkeep') continue;
      const to = join(plan, 'assets', t.name, relative(t.dir, a));
      map.set(a, { file: to, anchor: null });
      moves.push([a, to]);
    }
  }
  const archived = [];
  const arch = archive ? archiveDir(repoRoot) : null;
  if (arch) {
    for (const f of walk(arch)) if (!(f === join(arch, 'README.md'))) archived.push(f);
    for (const f of archived) {
      map.set(f, { file: join(arch, 'README.md'), anchor: null });
      for (let d = dirname(f); d.startsWith(arch + sep); d = dirname(d)) map.set(d, { file: join(arch, 'README.md'), anchor: null });
    }
  }

  const docsBefore = walk(join(repoRoot, 'docs'), (f) => f.endsWith('.md')).length;
  const ticketFiles = convert.reduce((n, t) => n + t.md.length + t.issueFiles.length, 0);
  const archivedMd = archived.filter((f) => f.endsWith('.md')).length;
  const docsAfter = docsBefore - ticketFiles + convert.length - archivedMd + (arch && !existsSync(join(arch, 'README.md')) ? 1 : 0);
  const summary = {
    repo: basename(repoRoot),
    docsBefore,
    docsAfter,
    converted: convert.length,
    skipped: skipped.map((t) => toPosix(relative(repoRoot, t.dir))),
    assetsMoved: moves.length,
    archived: archived.length,
  };
  log(`${summary.repo}: ${docsBefore} → ${docsAfter} file Markdown trong docs/`);
  log(`  Ticket chuyển: ${convert.length}; ảnh/file kèm dời: ${moves.length}; archive xoá: ${archived.length}`);
  if (skipped.length) log(`  Ticket mở có issues/, cần người chia thành Ticket:\n${summary.skipped.map((s) => `    - ${s}`).join('\n')}`);
  if (dryRun) return summary;

  const inConverted = (f) => convert.some((t) => f.startsWith(t.dir + sep));
  // 1. Link trong mọi file Markdown khác (repo và các root được truyền vào).
  const roots = [repoRoot, ...linkRoots.map((r) => resolve(r))];
  const seen = new Set();
  for (const root of roots) {
    for (const f of walk(root, (p) => p.endsWith('.md'))) {
      if (seen.has(f) || inConverted(f) || archived.includes(f)) continue;
      if (root !== repoRoot && f.startsWith(repoRoot + sep)) continue;
      seen.add(f);
      const text = readFileSync(f, 'utf8');
      const next = rewriteLinks(text, dirname(f), dirname(f), map);
      if (next !== text) writeFileSync(f, next);
    }
  }
  // 2. Ghép từng Ticket; link bên trong tính lại từ thư mục cha.
  for (const t of convert) {
    const read = (f) => rewriteLinks(readFileSync(f, 'utf8').replaceAll('\r\n', '\n'), dirname(f), dirname(t.dir), map);
    writeFileSync(`${t.dir}.md`, mergeTicket(t, read));
  }
  for (const [from, to] of moves) {
    mkdirSync(dirname(to), { recursive: true });
    renameSync(from, to);
  }
  for (const t of convert) rmSync(t.dir, { recursive: true, force: true });
  // 3. Archive.
  if (arch) {
    const index = archiveIndex(repoRoot, archived);
    for (const f of archived) rmSync(f, { force: true });
    for (const d of readdirSync(arch)) if (d !== 'README.md') rmSync(join(arch, d), { recursive: true, force: true });
    writeFileSync(join(arch, 'README.md'), index);
  }
  return summary;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const repo = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--links');
  if (!repo) {
    console.error('Cách dùng: node scripts/migrate-tickets.mjs <repoRoot> [--archive] [--dry-run] [--links <root>...]');
    process.exit(2);
  }
  const linkRoots = args.flatMap((a, i) => (args[i - 1] === '--links' ? [a] : []));
  migrate(repo, { archive: args.includes('--archive'), dryRun: args.includes('--dry-run'), linkRoots });
}
