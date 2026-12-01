#!/usr/bin/env node
// Builds the release audit report from the Phase Work breakdowns and the three application repositories.
//
//   node scripts/audit.mjs            write docs/business-implementation/reports/status-<today>.md
//   node scripts/audit.mjs --stdout   print the report instead of writing it
//   node scripts/audit.mjs --date 2026-12-01 --force
//   node scripts/audit.mjs --stdout --strict   exit 1 when an open Ticket sits outside the plan (CI)
//   node scripts/audit.mjs --plan     only rewrite docs/business-implementation/plan.md
//
// Writing the report also rewrites plan.md: Phase → việc (Module or Feature) → what each repository does, with links.
//
// The Phase files own which Work Item belongs to which Phase. Each Ticket's own file owns its status.
// This script only reads; it never edits a Ticket.

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PLAN_DIR = join(ROOT, 'docs/business-implementation');
const PHASE_DIR = join(PLAN_DIR, 'phases');
const REPORT_DIR = join(PLAN_DIR, 'reports');
const JOURNEYS = join(ROOT, 'docs/testing/critical-journeys.md');
const REPOS = {
  Backend: 'be-demo',
  CMS: 'cms',
  Storefront: 'fe-ecommerce-nike-style',
  Workspace: '.',
};
// How a `Cross-repo blocked by:` line names a Ticket in each repository.
const PREFIX = { 'be-demo': 'be-demo', storefront: 'fe-ecommerce-nike-style', cms: 'cms', workspace: '.' };
const REPO_ORDER = ['Backend', 'CMS', 'Storefront', 'Workspace'];

// ---------- arguments ----------

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const today = new Date();
const date =
  option('--date') ??
  `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

// ---------- reading Tickets ----------

const DONE = new Set(['done', 'resolved', 'superseded', 'closed']);
const DOING = new Set(['in-progress', 'in-review', 'doing']);
const DROPPED = new Set(['wontfix']);

function normaliseStatus(raw) {
  const s = (raw ?? '').trim().toLowerCase().split(/[\s—(]/)[0];
  if (DONE.has(s)) return 'done';
  if (DOING.has(s)) return 'doing';
  if (DROPPED.has(s)) return 'dropped';
  return 'todo';
}

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const fm = {};
  let listKey = null;
  for (const line of m[1].split('\n')) {
    const item = line.match(/^\s+-\s+(.+)$/);
    if (item && listKey) {
      fm[listKey].push(item[1].trim());
      continue;
    }
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, value] = kv;
    if (value === '' || value === '[]') {
      fm[key] = [];
      listKey = key;
    } else {
      fm[key] = value.trim();
      listKey = null;
    }
  }
  return fm;
}

function splitList(value) {
  return value
    .replace(/\*/g, '')
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => s && !/^(none|—|-|không)$/i.test(s));
}

// Reads one Ticket or issue file: status, title and blockers, in either format the repositories use.
function readTicket(file) {
  const text = readFileSync(file, 'utf8');
  const fm = frontmatter(text);
  const title = (text.match(/^#\s+(.+)$/m)?.[1] ?? relative(ROOT, file)).trim();
  let status = fm?.status;
  if (!status || Array.isArray(status)) status = text.match(/^\**Status:?\**:?[ \t]*(.+)$/im)?.[1];
  if (!status) {
    // A Ticket without a status line is placed by its folder.
    if (file.includes('/done/')) status = 'done';
    else if (file.includes('/wontfix/')) status = 'wontfix';
    else status = 'todo';
  }
  let blockers = [];
  if (fm && Array.isArray(fm['blocked-by']) && fm['blocked-by'].length) blockers = fm['blocked-by'];
  else {
    const line = text.match(/^\**Blocked by:?\**:?[ \t]*(.*)$/im)?.[1];
    if (line) blockers = splitList(line);
  }
  // Blockers the repository's own field cannot name: another repository, another CMS feature, a Contract Version.
  const cross = splitList(text.match(/^\**Cross-repo blocked by:?\**:?[ \t]*(.*)$/im)?.[1] ?? '');
  return { file, title, rawStatus: String(status).trim(), status: normaliseStatus(status), blockers, cross };
}

// A link breaks when a Ticket moves between todo/, done/ and wontfix/. Find it in its new folder.
function locate(file) {
  if (existsSync(file)) return { file, stale: false };
  // Either separator, so the audit gives the same result on Windows as on Linux.
  for (const from of ['todo', 'done', 'wontfix']) {
    const folder = new RegExp(`([\\\\/])${from}([\\\\/])`);
    if (!folder.test(file)) continue;
    for (const to of ['todo', 'done', 'wontfix']) {
      const moved = file.replace(folder, `$1${to}$2`);
      if (moved !== file && existsSync(moved)) return { file: moved, stale: true };
    }
  }
  return null;
}

// Resolves one blocker name to a Ticket file: "28-cod-checkout" (a Ticket folder) or "06" (a sibling issue).
function resolveBlocker(ticketFile, name) {
  const dir = dirname(ticketFile);
  // Same-folder blocker: a number with an optional letter suffix (5, 07, 04c).
  const local = name.match(/^(\d+)([a-z]?)$/);
  if (local) {
    const prefix = `${local[1].padStart(2, '0')}${local[2]}-`;
    const sibling = readdirSync(dir).find((f) => f.startsWith(prefix) && f.endsWith('.md'));
    return sibling ? join(dir, sibling) : null;
  }
  const tasks = ticketFile.match(/^(.*[\\/]docs[\\/]plan[\\/]tasks)[\\/]/)?.[1];
  if (!tasks) return null;
  for (const folder of ['todo', 'done', 'wontfix']) {
    const spec = join(tasks, folder, name, 'spec.md');
    if (existsSync(spec)) return spec;
  }
  return null;
}

// Resolves one cross-repository blocker: be-demo#30, storefront#51, cms#06/08, workspace#01 or openapi-v0.7.1.
// Returns true when it is done, false when it is open, null when it cannot be found.
function crossDone(name) {
  if (/^openapi-v\d+\.\d+\.\d+$/.test(name)) return tags().includes(name);
  const m = name.match(/^([\w-]+)#(\d+)(?:\/(\d+))?$/);
  const dir = m && PREFIX[m[1]];
  if (!dir) return null;
  const tasks = join(ROOT, dir, 'docs/plan/tasks');
  for (const folder of ['todo', 'done', 'wontfix']) {
    const base = join(tasks, folder);
    if (!existsSync(base)) continue;
    const ticket = readdirSync(base).find((f) => f.startsWith(`${m[2].padStart(2, '0')}-`));
    if (!ticket) continue;
    let file = join(base, ticket, 'spec.md');
    if (m[3]) {
      const issues = join(base, ticket, 'issues');
      const issue = existsSync(issues) && readdirSync(issues).find((f) => f.startsWith(`${m[3].padStart(2, '0')}-`));
      if (!issue) return null;
      file = join(issues, issue);
    }
    return existsSync(file) ? ticketOf(file).status === 'done' : null;
  }
  return null;
}

let tagCache;
function tags() {
  if (!tagCache) {
    try {
      tagCache = execFileSync('git', ['-C', join(ROOT, 'be-demo'), 'tag', '-l', 'openapi-v*', '--sort=-v:refname'], {
        encoding: 'utf8',
      })
        .split('\n')
        .map((t) => t.trim())
        .filter(Boolean);
    } catch {
      tagCache = [];
      warnings.push('Không đọc được tag Contract Version của Backend.');
    }
  }
  return tagCache;
}

// True when the contract on the Backend's dev branch is the one the latest tag published.
function contractPublished() {
  const show = (ref) => {
    try {
      return execFileSync('git', ['-C', join(ROOT, 'be-demo'), 'show', `${ref}:docs/openapi/openapi.json`], {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      return null;
    }
  };
  const latest = tags()[0];
  const dev = show('origin/dev') ?? show('dev');
  if (!latest || dev === null) return null;
  return show(latest) === dev;
}

// ---------- reading Journeys ----------

function readJourneys() {
  const journeys = {};
  if (!existsSync(JOURNEYS)) return journeys;
  for (const line of readFileSync(JOURNEYS, 'utf8').split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    if (!/^J\d+$/.test(cells[1] ?? '')) continue;
    const raw = cells[cells.length - 2];
    let status = 'todo';
    if (/^chạy được$/i.test(raw)) status = 'done';
    else if (/^chạy được/i.test(raw)) status = 'doing';
    journeys[cells[1]] = { title: cells[2], rawStatus: raw, status };
  }
  return journeys;
}

// ---------- reading Phases ----------

function readPhase(file) {
  const text = readFileSync(file, 'utf8');
  const number = Number(file.match(/phase-(\d+)\.md$/)[1]);
  const name = text.match(/^#\s+(.+)$/m)[1].trim();
  const section = (heading) => {
    const start = text.search(new RegExp(`^## ${heading}`, 'mi'));
    if (start < 0) return '';
    const rest = text.slice(start + 3);
    const end = rest.search(/^## /m);
    return end < 0 ? rest : rest.slice(0, end);
  };

  const refs = Object.fromEntries([...text.matchAll(/^\[([^\]]+)\]:\s*(\S+)/gm)].map((m) => [m[1], m[2]]));
  const items = [];
  for (const line of section('Work breakdown').split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    if (cells.length < 7 || !/^P\d+-/.test(cells[1])) continue;
    const [, id, module, repo, work, ticket, carry] = cells;
    items.push({ id, module, repo, work, ticketCell: ticket, carryOver: carry === 'yes', phaseFile: file, refs });
  }

  const exit = section('Phase exit checklist') || section('Production go-live checklist');
  const checked = (exit.match(/^- \[x\]/gim) ?? []).length;
  const open = (exit.match(/^- \[ \]/gm) ?? []).length;
  return { number, name, items, gate: { checked, total: checked + open } };
}

// ---------- building the model ----------

const warnings = [];
const journeys = readJourneys();
// A journey counts only when the suite that runs it exists in this repository.
if (!existsSync(join(ROOT, 'e2e'))) {
  const claimed = Object.entries(journeys).filter(([, j]) => j.status !== 'todo');
  if (claimed.length)
    warnings.push(
      `Thư mục e2e/ chưa có trong workspace, nhưng critical-journeys.md ghi ${claimed.map(([id]) => id).join(', ')} là chạy được. Chưa có bằng chứng nên audit tính là todo.`,
    );
  for (const [, j] of claimed) {
    j.rawStatus = `${j.rawStatus}, chưa có e2e/`;
    j.status = 'todo';
  }
}
const referenced = new Set();
const phases = readdirSync(PHASE_DIR)
  .filter((f) => /^phase-\d+\.md$/.test(f))
  .map((f) => readPhase(join(PHASE_DIR, f)))
  .sort((a, b) => a.number - b.number);

const ticketCache = new Map();
const ticketOf = (file) => {
  if (!ticketCache.has(file)) ticketCache.set(file, readTicket(file));
  return ticketCache.get(file);
};

for (const phase of phases) {
  for (const item of phase.items) {
    const cell = item.ticketCell;
    if (/^NEW\b/i.test(cell)) {
      item.kind = 'missing';
      item.status = 'missing';
      item.ref = 'NEW';
      continue;
    }
    if (cell === 'CONTRACT') {
      item.kind = 'contract';
      item.ref = `contract ${tags()[0] ?? '?'}`;
      const published = contractPublished();
      item.status = published ? 'done' : 'todo';
      item.rawStatus = published === null ? 'không đọc được' : published ? 'đã phát hành' : 'dev có thay đổi chưa phát hành';
      continue;
    }
    if (/^J\d+$/.test(cell)) {
      item.kind = 'journey';
      item.ref = cell;
      const j = journeys[cell];
      if (!j) {
        item.status = 'missing';
        warnings.push(`${item.id}: hành trình ${cell} không có trong docs/testing/critical-journeys.md.`);
      } else {
        item.status = j.status;
        item.rawStatus = j.rawStatus;
      }
      continue;
    }
    const inline = cell.match(/\[([^\]]+)\]\(([^)]+)\)/);
    const byRef = cell.match(/\[([^\]]+)\]\[([^\]]+)\]/);
    const link = inline ?? (byRef && item.refs[byRef[2]] ? [cell, byRef[1], item.refs[byRef[2]]] : null);
    if (!link) {
      item.kind = 'missing';
      item.status = 'missing';
      item.ref = cell || '—';
      warnings.push(`${item.id}: ô Ticket "${cell}" không phải link, \`NEW\` hay mã hành trình.`);
      continue;
    }
    item.ref = link[1];
    const found = locate(resolve(dirname(item.phaseFile), link[2]));
    if (!found) {
      item.kind = 'missing';
      item.status = 'missing';
      warnings.push(`${item.id}: link ${link[2]} không trỏ tới file nào.`);
      continue;
    }
    if (found.stale) warnings.push(`${item.id}: link tới ${item.ref} đã cũ, Ticket nằm ở ${relative(ROOT, found.file)}.`);
    referenced.add(found.file);
    const t = ticketOf(found.file);
    item.kind = 'ticket';
    item.file = found.file;
    item.status = t.status;
    item.rawStatus = t.rawStatus;
    item.openBlockers = [];
    for (const name of t.blockers) {
      const bf = resolveBlocker(found.file, name);
      if (!bf) {
        item.openBlockers.push(`${name} (?)`);
        continue;
      }
      if (ticketOf(bf).status !== 'done') item.openBlockers.push(name);
    }
    for (const name of t.cross) {
      const done = crossDone(name);
      if (done === null) item.openBlockers.push(`${name} (?)`);
      else if (!done) item.openBlockers.push(name);
    }
    if (item.status === 'todo' && item.openBlockers.length) item.status = 'blocked';
  }
}

// Open Tickets in the repositories that no Phase lists.
function openTicketFiles(repoDir) {
  const files = [];
  const plan = join(ROOT, repoDir, 'docs/plan');
  const todo = join(plan, 'tasks/todo');
  if (existsSync(todo)) {
    for (const t of readdirSync(todo)) {
      const issues = join(todo, t, 'issues');
      const spec = join(todo, t, 'spec.md');
      // The CMS tracks status per issue; a spec there is only the effort's cover page.
      if (repoDir === 'cms' && existsSync(issues)) {
        for (const f of readdirSync(issues)) if (/^\d+-.*\.md$/.test(f)) files.push(join(issues, f));
      } else if (existsSync(spec)) files.push(spec);
    }
  }
  const initiatives = join(plan, 'initiatives');
  if (repoDir === 'cms' && existsSync(initiatives)) {
    for (const i of readdirSync(initiatives)) {
      const issues = join(initiatives, i, 'issues');
      if (!existsSync(issues)) continue;
      for (const f of readdirSync(issues)) if (/^\d+-.*\.md$/.test(f)) files.push(join(issues, f));
    }
  }
  return files.filter((f) => ['todo', 'doing'].includes(ticketOf(f).status));
}

const unplaced = {};
for (const [repo, dir] of Object.entries(REPOS)) {
  if (!existsSync(join(ROOT, dir))) {
    warnings.push(`Không thấy thư mục ${dir}/: số liệu ${repo} không đầy đủ.`);
    continue;
  }
  unplaced[repo] = openTicketFiles(dir).filter((f) => !referenced.has(f));
}

// Contract Versions.
function contract() {
  const latest = tags()[0] ?? null;
  if (contractPublished() === false)
    warnings.push(`\`openapi.json\` trên nhánh dev của Backend khác bản đã tag ${latest}: có thay đổi contract chưa phát hành.`);
  const pin = (file) => {
    const path = join(ROOT, file);
    return existsSync(path) ? (readFileSync(path, 'utf8').match(/openapi-v\d+\.\d+\.\d+/)?.[0] ?? null) : null;
  };
  return {
    latest,
    CMS: pin('cms/.env.development'),
    Storefront: pin('fe-ecommerce-nike-style/scripts/gen-api.mjs'),
  };
}
const versions = contract();

// ---------- rendering ----------

const ICON = { done: '✅ done', doing: '🔵 doing', todo: '⚪ todo', blocked: '🟠 blocked', missing: '🔴 chưa có Ticket', dropped: '⚫ wontfix' };
const COUNTED = ['done', 'doing', 'todo', 'blocked', 'missing'];
const tally = (items) => {
  const t = Object.fromEntries(COUNTED.map((k) => [k, 0]));
  let total = 0;
  for (const i of items) {
    if (i.status === 'dropped') continue;
    t[i.status] += 1;
    total += 1;
  }
  return { ...t, total, pct: total ? Math.round((t.done / total) * 100) : 0 };
};
const openCarry = (items) => items.filter((i) => i.carryOver && !['done', 'dropped'].includes(i.status)).length;
const bar = (pct) => '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
// Markdown links always use '/', even when the audit runs on Windows.
const rel = (file) => relative(REPORT_DIR, file).replaceAll('\\', '/');
const all = phases.flatMap((p) => p.items);

const out = [];
const w = (s = '') => out.push(s);

w(`# Audit report ${date}`);
w();
w(
  `> Sinh bởi \`node scripts/audit.mjs\`. Snapshot có ngày: không sửa tay, chạy lại script để tạo bản mới. Phase lấy từ bảng Work breakdown trong \`phases/\`; trạng thái lấy từ file Ticket của từng repo.`,
);
w();
const total = tally(all);
w(`**Toàn MVP:** ${total.done}/${total.total} Work Item xong (${total.pct}%) · ${total.doing} đang làm · ${total.blocked} bị chặn · ${total.missing} chưa có Ticket.`);
w();

w('## Theo Phase');
w();
w('| Phase | Tiến độ | Done | Doing | Todo | Blocked | Chưa có Ticket | Carry-over còn mở | Exit gate |');
w('|---|---|---|---|---|---|---|---|---|');
for (const p of phases) {
  const t = tally(p.items);
  w(
    `| [${p.number}](${rel(join(PHASE_DIR, `phase-${p.number}.md`))}) ${p.name.replace(/^Phase \d+ — /, '')} | \`${bar(t.pct)}\` ${t.pct}% | ${t.done} | ${t.doing} | ${t.todo} | ${t.blocked} | ${t.missing} | ${openCarry(p.items)} | ${p.gate.checked}/${p.gate.total} |`,
  );
}
w();

w('## Theo Repo × Phase');
w();
w(`| Repo | ${phases.map((p) => `P${p.number}`).join(' | ')} | Tổng |`);
w(`|---|${phases.map(() => '---').join('|')}|---|`);
for (const repo of REPO_ORDER) {
  const mine = all.filter((i) => i.repo === repo);
  if (!mine.length) continue;
  const cells = phases.map((p) => {
    const t = tally(p.items.filter((i) => i.repo === repo));
    return t.total ? `${t.done}/${t.total}` : '—';
  });
  const t = tally(mine);
  w(`| ${repo} | ${cells.join(' | ')} | ${t.done}/${t.total} (${t.pct}%) |`);
}
w();

w('## Theo Module');
w();
w('| Module | Phase | Done | Tổng | Tiến độ |');
w('|---|---|---|---|---|');
const modules = [...new Set(all.map((i) => i.module))];
for (const m of modules) {
  const mine = all.filter((i) => i.module === m);
  const t = tally(mine);
  const ph = [...new Set(mine.map((i) => i.id.match(/^P(\d+)/)[1]))].join(', ');
  w(`| ${m} | ${ph} | ${t.done} | ${t.total} | \`${bar(t.pct)}\` ${t.pct}% |`);
}
w();

w('## Contract Version');
w();
w('| Repo | Pin | Trạng thái |');
w('|---|---|---|');
w(`| Backend (tag mới nhất) | \`${versions.latest ?? '?'}\` | — |`);
for (const repo of ['CMS', 'Storefront']) {
  const v = versions[repo];
  const ok = v && v === versions.latest;
  w(`| ${repo} | \`${v ?? '?'}\` | ${ok ? '✅ khớp' : '⚠️ cũ hơn tag mới nhất'} |`);
}
w();

w('## Chi tiết từng Phase');
for (const p of phases) {
  w();
  w(`### ${p.name}`);
  w();
  w('| ID | Module | Repo | Việc | Ticket | Carry-over | Trạng thái | Chặn bởi |');
  w('|---|---|---|---|---|---|---|---|');
  for (const i of p.items) {
    const ticket = i.file ? `[${i.ref}](${rel(i.file)})` : i.ref;
    const raw = i.rawStatus && !['done', 'todo'].includes(i.rawStatus) ? ` (${i.rawStatus})` : '';
    const blockers = i.openBlockers?.length ? i.openBlockers.join(', ') : '';
    w(`| ${i.id} | ${i.module} | ${i.repo} | ${i.work} | ${ticket} | ${i.carryOver ? '↩' : ''} | ${ICON[i.status]}${raw} | ${blockers} |`);
  }
}
w();

w('## Cần xử lý');
w();
const missing = all.filter((i) => i.status === 'missing');
w(`### Work Item chưa có Ticket (${missing.length})`);
w();
w('Tạo Ticket trong repo sở hữu trước khi Phase đó bắt đầu, rồi thay `NEW` bằng link.');
w();
for (const p of phases) {
  const mine = missing.filter((i) => i.id.startsWith(`P${p.number}-`));
  if (mine.length) w(`- **Phase ${p.number}:** ${mine.map((i) => `${i.id} (${i.repo})`).join(', ')}`);
}
w();
const blocked = all.filter((i) => i.status === 'blocked');
w(`### Bị chặn (${blocked.length})`);
w();
for (const i of blocked) w(`- ${i.id} ${i.ref}: chờ ${i.openBlockers.join(', ')}`);
if (!blocked.length) w('Không có.');
w();
const unplacedCount = Object.values(unplaced).reduce((n, f) => n + f.length, 0);
w(`### ❌ Ticket mở nằm ngoài kế hoạch (${unplacedCount})`);
w();
w('Mọi Ticket mở phải thuộc một Phase. Thêm nó vào Work breakdown (Carry-over = yes nếu có từ trước), hoặc chuyển sang `wontfix` trong repo của nó kèm lý do.');
w();
for (const [repo, files] of Object.entries(unplaced)) {
  w(`- **${repo}** (${files.length}): ${files.length ? files.map((f) => `\`${relative(join(ROOT, REPOS[repo]), f)}\``).join(', ') : 'không có'}`);
}
w();
// Finish what is open first: a repository starts a later Phase only when nothing startable is left in earlier ones.
const ahead = [];
for (const i of all.filter((x) => x.status === 'doing' && x.kind === 'ticket')) {
  const phase = Number(i.id.match(/^P(\d+)/)[1]);
  const startable = all.filter(
    (x) => x.repo === i.repo && x.kind === 'ticket' && x.status === 'todo' && Number(x.id.match(/^P(\d+)/)[1]) < phase,
  );
  if (startable.length) ahead.push(`- ${i.id} ${i.ref} (Phase ${phase}) đang làm trong khi ${i.repo} còn ${startable.length} việc làm được ở Phase trước: ${startable.map((x) => x.id).join(', ')}`);
}
w(`### Làm vượt Phase (${ahead.length})`);
w();
w('Chỉ việc đã bắt đầu trước quy tắc 2026-12-01 (be-demo#29) được giữ; việc mới phải đợi các Phase trước của cùng repo hết việc làm được.');
w();
for (const line of ahead) w(line);
if (!ahead.length) w('Không có.');
w();
w(`### Cảnh báo (${warnings.length})`);
w();
for (const m of warnings) w(`- ${m}`);
if (!warnings.length) w('Không có.');


// ---------- plan.md: Phase → việc → what each repository does ----------

const PLAN_FILE = join(PLAN_DIR, 'plan.md');
const relPlan = (file) => relative(PLAN_DIR, file).replaceAll('\\', '/');
const byId = new Map(all.map((i) => [i.id, i]));
const phaseOf = (i) => Number(i.id.match(/^P(\d+)/)[1]);

// Features: name and Phase from features.md, Work Items from feature-work-items.md.
const features = [];
{
  const names = {};
  for (const line of readFileSync(join(PLAN_DIR, 'features.md'), 'utf8').split('\n')) {
    const c = line.split('|').map((x) => x.trim());
    if (/^F\d+$/.test(c[1] ?? '')) names[c[1]] = { name: c[2], phase: Number(c[3]) };
  }
  for (const line of readFileSync(join(PLAN_DIR, 'feature-work-items.md'), 'utf8').split('\n')) {
    const c = line.split('|').map((x) => x.trim());
    if (!/^F\d+$/.test(c[1] ?? '') || !names[c[1]]) continue;
    const ids = new Set();
    for (const cell of c.slice(2)) {
      for (const m of cell.matchAll(/P\d+-[A-Z0-9]+(?:-[A-Z0-9]+)*/g)) if (byId.has(m[0])) ids.add(m[0]);
      // "P2-E2E-J1, J2, J3" names three journeys.
      const e2e = cell.match(/(P\d+-E2E-)J\d+/);
      if (e2e) for (const m of cell.matchAll(/(?<!-)\bJ(\d+)\b/g)) if (byId.has(`${e2e[1]}J${m[1]}`)) ids.add(`${e2e[1]}J${m[1]}`);
    }
    features.push({ id: c[1], ...names[c[1]], items: [...ids].map((id) => byId.get(id)) });
  }
}
const featuresOf = (i) => features.filter((f) => f.items.includes(i)).map((f) => f.id);
const sortItems = (items) =>
  [...items].sort((a, b) => phaseOf(a) - phaseOf(b) || REPO_ORDER.indexOf(a.repo) - REPO_ORDER.indexOf(b.repo));
const planRow = (i, withPhase) => {
  const ticket = i.file ? `[${i.ref}](${relPlan(i.file)})` : i.status === 'missing' ? `chưa có, viết trước Phase ${phaseOf(i)}` : i.ref;
  const wait = i.openBlockers?.length ? ` (chờ ${i.openBlockers.join(', ')})` : '';
  const raw = i.rawStatus && !['done', 'todo'].includes(i.rawStatus) && i.status !== 'blocked' ? ` (${i.rawStatus})` : '';
  return `| ${i.repo} |${withPhase ? ` ${phaseOf(i)} |` : ''} ${i.work} | ${ticket} | ${ICON[i.status]}${raw}${wait} |`;
};

const plan = [];
const pw = (x = '') => plan.push(x);
pw('# Kế hoạch theo Phase và repo');
pw();
pw(
  `> Sinh bởi \`node scripts/audit.mjs\` ngày ${date}: không sửa tay. Sửa Work breakdown trong \`phases/\`, \`features.md\` hoặc \`feature-work-items.md\`, rồi chạy lại. Trạng thái là lúc sinh file; số mới nhất ở \`reports/\`. Thứ tự và các đợt: [Execution plan](roadmap.md#execution-plan).`,
);
pw();
pw('Mỗi Phase chia theo việc. Phase 0 và 5 là nền móng nên chia theo Module; Phase 1–4 chia theo Feature, và một Feature liệt kê cả việc nền của nó ở Phase trước (cột Phase).');
for (const p of phases) {
  pw();
  const t = tally(p.items);
  pw(`## [${p.name}](phases/phase-${p.number}.md)`);
  pw();
  pw(`${t.done}/${t.total} xong · ${t.doing} đang làm · ${t.blocked} bị chặn · ${t.missing} chưa có Ticket · exit gate ${p.gate.checked}/${p.gate.total}.`);
  const shown = new Set();
  if (p.number >= 1 && p.number <= 4) {
    for (const f of features.filter((x) => x.phase === p.number)) {
      if (!f.items.length) continue;
      pw();
      pw(`### ${f.id} ${f.name}`);
      pw();
      pw('| Repo | Phase | Làm gì | Ticket | Trạng thái |');
      pw('|---|---|---|---|---|');
      for (const i of sortItems(f.items)) {
        pw(planRow(i, true));
        if (phaseOf(i) === p.number) shown.add(i);
      }
    }
  }
  const rest = p.items.filter((i) => !shown.has(i));
  const modulesHere = [...new Set(rest.map((i) => i.module))];
  for (const m of modulesHere) {
    pw();
    pw(p.number >= 1 && p.number <= 4 ? `### Khác: ${m}` : `### ${m}`);
    pw();
    pw('| Repo | Làm gì | Ticket | Trạng thái |');
    pw('|---|---|---|---|');
    for (const i of sortItems(rest.filter((x) => x.module === m))) {
      const serves = featuresOf(i);
      const row = planRow(i, false);
      pw(serves.length ? row.replace(` | ${i.work} |`, ` | ${i.work} (cho ${serves.join(', ')}) |`) : row);
    }
  }
}
const planText = `${plan.join('\n')}\n`;
if (flag('--plan')) {
  writeFileSync(PLAN_FILE, planText);
  console.log(`Đã ghi ${relative(ROOT, PLAN_FILE)}.`);
  process.exit(0);
}

const report = `${out.join('\n')}\n`;
const strictFailure = flag('--strict') && unplacedCount > 0;
if (flag('--stdout')) {
  process.stdout.write(report);
} else {
  const target = join(REPORT_DIR, `status-${date}.md`);
  if (existsSync(target) && !flag('--force')) {
    console.error(`${relative(ROOT, target)} đã tồn tại. Snapshot không được sửa; dùng --force nếu chắc chắn.`);
    process.exit(1);
  }
  writeFileSync(target, report);
  writeFileSync(PLAN_FILE, planText);
  console.log(`Đã ghi ${relative(ROOT, target)}: ${total.done}/${total.total} Work Item xong (${total.pct}%).`);
}
if (strictFailure) {
  console.error(`${unplacedCount} open Ticket(s) sit outside the plan; see "Ticket mở nằm ngoài kế hoạch".`);
  process.exit(1);
}
