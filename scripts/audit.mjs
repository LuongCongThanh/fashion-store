#!/usr/bin/env node
// Builds the release audit report from the Phase Work breakdowns and workspace Tickets.
//
//   node scripts/audit.mjs            rewrite docs/supporting/business-implementation/plan.md
//   node scripts/audit.mjs --stdout   print it instead of writing it
//   node scripts/audit.mjs --stdout --strict   exit 1 when an open Ticket sits outside the plan (CI)
//
// plan.md: MVP totals (Phases 0–5), then every Phase → work → what each repository does.
//
// The Phase files own which Work Item belongs to which Phase. Each Ticket's own file owns its status.
// This script only reads; it never edits a Ticket.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPOS = {
  Backend: 'apps/backend',
  CMS: 'apps/cms',
  Storefront: 'apps/storefront',
  Workspace: '.',
};
// Resolves legacy blocker references to app-local Tickets that have not moved into the workspace plan.
const PREFIX = { 'be-demo': 'apps/backend', storefront: 'apps/storefront', cms: 'apps/cms', workspace: '.' };
const REPO_ORDER = ['Backend', 'CMS', 'Storefront', 'Workspace'];
// The `apps` a workspace Ticket names (workspace#22), and the one status set every Ticket uses.
const APP_REPO = { backend: 'Backend', cms: 'CMS', storefront: 'Storefront' };
export const TICKET_STATUSES = {
  todo: ['todo', 'ready-for-agent', 'in-progress'],
  done: ['done'],
  wontfix: ['wontfix'],
};

/** Problems of one workspace one-file Ticket: a status outside the set or its folder, an unknown app. */
export function ticketProblems(file, text) {
  const fm = frontmatter(text) ?? {};
  const folder = folderStatus(file);
  const status = typeof fm.status === 'string' ? fm.status : '';
  const problems = [];
  if (!TICKET_STATUSES[folder].includes(status))
    problems.push(
      `status \`${status || '(none)'}\` does not belong in tasks/${folder}/ (${TICKET_STATUSES[folder].join(', ')})`,
    );
  const apps = Array.isArray(fm.apps) ? fm.apps : splitList(String(fm.apps ?? '').replace(/^\[|\]$/g, ''));
  for (const app of apps)
    if (!APP_REPO[app]) problems.push(`unknown app \`${app}\` in apps (${Object.keys(APP_REPO).join(', ')})`);
  return problems;
}

/** The repository a workspace Ticket counts for: its first app, else the workspace. */
export function ticketRepo(text) {
  const fm = frontmatter(text) ?? {};
  const apps = Array.isArray(fm.apps) ? fm.apps : splitList(String(fm.apps ?? '').replace(/^\[|\]$/g, ''));
  return APP_REPO[apps[0]] ?? 'Workspace';
}

// ---------- reading Tickets ----------

const DONE = new Set(['done', 'resolved', 'superseded', 'closed']);
const DOING = new Set(['in-progress', 'in-review', 'doing']);
const DROPPED = new Set(['wontfix']);

export function normaliseStatus(raw) {
  const s = (raw ?? '')
    .trim()
    .toLowerCase()
    .split(/[\s—(]/)[0];
  if (DONE.has(s)) return 'done';
  if (DOING.has(s)) return 'doing';
  if (DROPPED.has(s)) return 'dropped';
  return 'todo';
}

export function frontmatter(text) {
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

export function splitList(value) {
  return value
    .replace(/\*/g, '')
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => s && !/^(none|—|-|không)$/i.test(s));
}

// A Ticket without a status line is placed by its folder, whichever separator the path uses.
export function folderStatus(file) {
  if (/[\\/]done[\\/]/.test(file)) return 'done';
  if (/[\\/]wontfix[\\/]/.test(file)) return 'wontfix';
  return 'todo';
}

// Reads one Ticket or issue file: status, title and blockers, in either format the repositories use.
export function readTicket(file, root = dirname(file)) {
  // A Windows checkout may have CRLF line endings.
  const text = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
  const fm = frontmatter(text);
  const title = (text.match(/^#\s+(.+)$/m)?.[1] ?? relative(root, file)).trim();
  let status = fm?.status;
  if (!status || Array.isArray(status)) status = text.match(/^\**Status:?\**:?[ \t]*(.+)$/im)?.[1];
  if (!status) status = folderStatus(file);
  let blockers = [];
  if (fm && Array.isArray(fm['blocked-by']) && fm['blocked-by'].length) blockers = fm['blocked-by'];
  else {
    const line = text.match(/^\**Blocked by:?\**:?[ \t]*(.*)$/im)?.[1];
    if (line) blockers = splitList(line);
  }
  // Legacy blocker references retained while app-local Tickets are reconciled into the workspace plan.
  const cross = splitList(text.match(/^\**Cross-repo blocked by:?\**:?[ \t]*(.*)$/im)?.[1] ?? '');
  return { file, title, rawStatus: String(status).trim(), status: normaliseStatus(status), blockers, cross };
}

// Where a Ticket file could be after moving between todo/, done/ and wontfix/.
// Either separator, so the audit gives the same result on Windows as on Linux.
export function movedCandidates(file) {
  const candidates = [];
  for (const from of ['todo', 'done', 'wontfix']) {
    const folder = new RegExp(`([\\\\/])${from}([\\\\/])`);
    if (!folder.test(file)) continue;
    for (const to of ['todo', 'done', 'wontfix']) {
      const moved = file.replace(folder, `$1${to}$2`);
      if (moved !== file) candidates.push(moved);
    }
  }
  return candidates;
}

// A folder Ticket `NN-slug/spec.md` that became the one-file Ticket `NN-slug.md` (ADR 0008).
export function oneFileCandidate(file) {
  const m = file.match(/^(.*)[\\/]spec\.md$/);
  return m ? `${m[1]}.md` : null;
}

// A link breaks when a Ticket moves between todo/, done/ and wontfix/, or becomes one file. Find it.
export function locate(file, exists = existsSync) {
  if (exists(file)) return { file, stale: false };
  const one = oneFileCandidate(file);
  const candidates = [...movedCandidates(file), ...(one ? [one, ...movedCandidates(one)] : [])];
  const moved = candidates.find((f) => exists(f));
  return moved ? { file: moved, stale: true } : null;
}

// The `docs/supporting/plan/tasks` folder a Ticket file sits in, whichever separator the path uses.
export function tasksRoot(file) {
  return file.match(/^(.*[\\/]docs[\\/]supporting[\\/]plan[\\/]tasks)[\\/]/)?.[1] ?? null;
}

// A repository's plan folder (ADR 0007).
export function planDir(repoRoot) {
  return join(repoRoot, 'docs/supporting/plan');
}

// Resolves one blocker name to a Ticket file: "28-cod-checkout" (a one-file Ticket or a Ticket folder) or "06" (a sibling issue).
export function resolveBlocker(ticketFile, name) {
  const dir = dirname(ticketFile);
  // Same-folder blocker: a number with an optional letter suffix (5, 07, 04c).
  const local = name.match(/^(\d+)([a-z]?)$/);
  if (local) {
    const prefix = `${local[1].padStart(2, '0')}${local[2]}-`;
    const sibling = readdirSync(dir).find((f) => f.startsWith(prefix) && f.endsWith('.md'));
    return sibling ? join(dir, sibling) : null;
  }
  const tasks = tasksRoot(ticketFile);
  if (!tasks) return null;
  for (const folder of ['todo', 'done', 'wontfix']) {
    const one = join(tasks, folder, `${name}.md`);
    if (existsSync(one)) return one;
    const spec = join(tasks, folder, name, 'spec.md');
    if (existsSync(spec)) return spec;
  }
  return null;
}

// Builds the report for the workspace at `root`.
// Returns the Markdown report, the count of open Tickets outside the plan and the MVP totals.
export function buildReport({ root, date }) {
  const ROOT = root;
  const PLAN_DIR = join(ROOT, 'docs/supporting/business-implementation');
  const PHASE_DIR = join(PLAN_DIR, 'phases');
  const JOURNEYS = join(ROOT, 'docs/canonical/testing/critical-journeys.md');

  // Resolves legacy blocker references such as be-demo#30 or cms#06/08.
  // Returns true when resolved, false when open, and null when its state cannot be found.
  // Old Contract Version references no longer represent a release dependency in the workspace.
  function crossDone(name) {
    if (/^openapi-v\d+\.\d+\.\d+$/.test(name)) return true;
    const m = name.match(/^([\w-]+)#(\d+)(?:\/(\d+))?$/);
    const dir = m && PREFIX[m[1]];
    if (!dir) return null;
    const tasks = join(planDir(join(ROOT, dir)), 'tasks');
    for (const folder of ['todo', 'done', 'wontfix']) {
      const base = join(tasks, folder);
      if (!existsSync(base)) continue;
      const ticket = readdirSync(base).find((f) => f.startsWith(`${m[2].padStart(2, '0')}-`));
      if (!ticket) continue;
      // One-file Ticket (ADR 0008): no issues to look into.
      if (ticket.endsWith('.md')) return m[3] ? null : ticketOf(join(base, ticket)).status === 'done';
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
    const text = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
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
      const [, id, module, repo, work, ticket, carry, feature = ''] = cells;
      const features = feature
        .split(',')
        .map((f) => f.trim())
        .filter((f) => /^F\d+$/.test(f));
      items.push({
        id,
        module,
        repo,
        work,
        ticketCell: ticket,
        carryOver: carry === 'yes',
        features,
        phaseFile: file,
        refs,
      });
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
    if (!ticketCache.has(file)) ticketCache.set(file, readTicket(file, ROOT));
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
      // The workspace package is the shared interface for the Backend-owned API Contract.
      if (cell === 'API CONTRACT') {
        item.kind = 'contract';
        item.ref = 'API Contract workspace package';
        const openApi = join(ROOT, 'apps/backend/docs/openapi/openapi.json');
        const packageManifest = join(ROOT, 'packages/api-contract/package.json');
        if (existsSync(openApi) && existsSync(packageManifest)) {
          item.status = 'done';
          item.rawStatus = 'Backend OpenAPI → @fashion-store/api-contract';
        } else {
          item.status = 'todo';
          item.rawStatus = 'Backend OpenAPI or API Contract package missing';
          warnings.push(`${item.id}: Backend OpenAPI or packages/api-contract/package.json is missing.`);
        }
        continue;
      }
      if (/^J\d+$/.test(cell)) {
        item.kind = 'journey';
        item.ref = cell;
        const j = journeys[cell];
        if (!j) {
          item.status = 'missing';
          warnings.push(`${item.id}: hành trình ${cell} không có trong docs/canonical/testing/critical-journeys.md.`);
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
      if (found.stale)
        warnings.push(`${item.id}: link tới ${item.ref} đã cũ, Ticket nằm ở ${relative(ROOT, found.file)}.`);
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
    const plan = planDir(join(ROOT, repoDir));
    const todo = join(plan, 'tasks/todo');
    if (existsSync(todo)) {
      for (const t of readdirSync(todo)) {
        if (/^\d+-.*\.md$/.test(t)) {
          files.push(join(todo, t));
          continue;
        }
        const issues = join(todo, t, 'issues');
        const spec = join(todo, t, 'spec.md');
        // The CMS tracks status per issue; a spec there is only the effort's cover page.
        if (repoDir === REPOS.CMS && existsSync(issues)) {
          for (const f of readdirSync(issues)) if (/^\d+-.*\.md$/.test(f)) files.push(join(issues, f));
        } else if (existsSync(spec)) files.push(spec);
      }
    }
    const initiatives = join(plan, 'initiatives');
    if (repoDir === REPOS.CMS && existsSync(initiatives)) {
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
    unplaced[repo] ??= [];
    for (const file of openTicketFiles(dir).filter((f) => !referenced.has(f))) {
      // A workspace Ticket counts for the app its `apps` names first (workspace#22).
      const owner = dir === REPOS.Workspace ? ticketRepo(readFileSync(file, 'utf8')) : repo;
      (unplaced[owner] ??= []).push(file);
    }
  }

  // Every workspace one-file Ticket uses the one status set and names known apps.
  const badTickets = [];
  const tasks = join(planDir(ROOT), 'tasks');
  for (const state of Object.keys(TICKET_STATUSES)) {
    const dir = join(tasks, state);
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir).filter((n) => /^\d+-.*\.md$/.test(n))) {
      const file = join(dir, name);
      for (const problem of ticketProblems(file, readFileSync(file, 'utf8')))
        badTickets.push(`\`${relative(ROOT, file).replaceAll('\\', '/')}\`: ${problem}`);
    }
  }

  // ---------- rendering ----------

  const ICON = {
    done: '✅ done',
    doing: '🔵 doing',
    todo: '⚪ todo',
    blocked: '🟠 blocked',
    missing: '🔴 chưa có Ticket',
    dropped: '⚫ wontfix',
  };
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
  const all = phases.flatMap((p) => p.items);

  // Markdown links always use '/', even when the audit runs on Windows.
  const rel = (file) => relative(PLAN_DIR, file).replaceAll('\\', '/');
  const phaseOf = (i) => Number(i.id.match(/^P(\d+)/)[1]);

  // Feature names and Phase come from features.md; which Work Items serve a Feature, from the Feature column.
  const features = [];
  for (const line of readFileSync(join(PLAN_DIR, 'features.md'), 'utf8').split('\n')) {
    const c = line.split('|').map((x) => x.trim());
    if (/^F\d+$/.test(c[1] ?? ''))
      features.push({ id: c[1], name: c[2], phase: Number(c[3]), items: all.filter((i) => i.features.includes(c[1])) });
  }

  const out = [];
  const w = (s = '') => out.push(s);

  w('# Kế hoạch theo Phase và repo');
  w();
  w(
    `> Sinh bởi \`node scripts/audit.mjs\` ngày ${date}: không sửa tay. Sửa bảng Work breakdown trong \`phases/\` (cột Feature) hoặc \`features.md\`, rồi chạy lại. Trạng thái lấy từ file Ticket của từng repo tại lúc sinh. Thứ tự và các đợt: [Execution plan](roadmap.md#execution-plan).`,
  );
  w();
  const mvpItems = all.filter((item) => phaseOf(item) <= 5);
  const postMvpItems = all.filter((item) => phaseOf(item) > 5);
  const total = tally(mvpItems);
  const postMvp = tally(postMvpItems);
  w(
    `**MVP (Phase 0–5):** ${total.done}/${total.total} việc xong (${total.pct}%) · ${total.doing} đang làm · ${total.blocked} bị chặn · ${total.missing} chưa có Ticket.`,
  );
  w(
    `**Sau MVP (Phase 6+):** ${postMvp.done}/${postMvp.total} việc xong (${postMvp.pct}%) · ${postMvp.doing} đang làm · ${postMvp.blocked} bị chặn · ${postMvp.missing} chưa có Ticket.`,
  );
  w();
  w('| Phase | Tiến độ | Xong | Đang làm | Todo | Bị chặn | Chưa có Ticket | Carry-over còn mở | Exit gate |');
  w('|---|---|---|---|---|---|---|---|---|');
  for (const p of phases) {
    const t = tally(p.items);
    w(
      `| [${p.number}](#phase-${p.number}) ${p.name.replace(/^Phase \d+ — /, '')} | \`${bar(t.pct)}\` ${t.pct}% | ${t.done} | ${t.doing} | ${t.todo} | ${t.blocked} | ${t.missing} | ${openCarry(p.items)} | ${p.gate.checked}/${p.gate.total} |`,
    );
  }
  w();
  w(`| Repo | ${phases.map((p) => `P${p.number}`).join(' | ')} | MVP total |`);
  w(`|---|${phases.map(() => '---').join('|')}|---|`);
  for (const repo of REPO_ORDER) {
    const mine = all.filter((i) => i.repo === repo);
    if (!mine.length) continue;
    const cells = phases.map((p) => {
      const t = tally(p.items.filter((i) => i.repo === repo));
      return t.total ? `${t.done}/${t.total}` : '—';
    });
    const t = tally(mine.filter((i) => phaseOf(i) <= 5));
    w(`| ${repo} | ${cells.join(' | ')} | ${t.done}/${t.total} (${t.pct}%) |`);
  }
  w();

  const sortItems = (items) =>
    [...items].sort((a, b) => phaseOf(a) - phaseOf(b) || REPO_ORDER.indexOf(a.repo) - REPO_ORDER.indexOf(b.repo));
  const planRow = (i, withPhase, serves = []) => {
    const ticket = i.file
      ? `[${i.ref}](${rel(i.file)})`
      : i.status === 'missing'
        ? `chưa có, viết trước Phase ${phaseOf(i)}`
        : i.ref;
    const raw =
      i.rawStatus && !['done', 'todo'].includes(i.rawStatus) && i.status !== 'blocked' ? ` (${i.rawStatus})` : '';
    const wait = i.openBlockers?.length ? ` (chờ ${i.openBlockers.join(', ')})` : '';
    const work = serves.length ? `${i.work} (cho ${serves.join(', ')})` : i.work;
    return `| ${i.repo} |${withPhase ? ` ${phaseOf(i)} |` : ''} ${work} | ${ticket} | ${ICON[i.status]}${raw}${wait} |`;
  };

  for (const p of phases) {
    w();
    const t = tally(p.items);
    w(`## Phase ${p.number}`);
    w();
    w(
      `[${p.name}](phases/phase-${p.number}.md): ${t.done}/${t.total} xong · ${t.doing} đang làm · ${t.blocked} bị chặn · ${t.missing} chưa có Ticket · exit gate ${p.gate.checked}/${p.gate.total}.`,
    );
    const shown = new Set();
    if (p.number >= 1 && p.number <= 4) {
      for (const f of features.filter((x) => x.phase === p.number && x.items.length)) {
        w();
        w(`### ${f.id} ${f.name}`);
        w();
        w('| Repo | Phase | Làm gì | Ticket | Trạng thái |');
        w('|---|---|---|---|---|');
        for (const i of sortItems(f.items)) {
          w(planRow(i, true));
          if (phaseOf(i) === p.number) shown.add(i);
        }
      }
    }
    const rest = p.items.filter((i) => !shown.has(i));
    for (const m of [...new Set(rest.map((i) => i.module))]) {
      w();
      w(p.number >= 1 && p.number <= 4 ? `### Khác: ${m}` : `### ${m}`);
      w();
      w('| Repo | Làm gì | Ticket | Trạng thái |');
      w('|---|---|---|---|');
      for (const i of sortItems(rest.filter((x) => x.module === m))) w(planRow(i, false, i.features));
    }
  }

  w();
  w('## Cần xử lý');
  w();
  const unplacedCount = Object.values(unplaced).reduce((n, f) => n + f.length, 0);
  w(`### ❌ Ticket mở nằm ngoài kế hoạch (${unplacedCount})`);
  w();
  w(
    'Mọi Ticket mở phải thuộc một Phase. Thêm nó vào Work breakdown (Carry-over = yes nếu có từ trước), hoặc chuyển sang `wontfix` trong repo của nó kèm lý do.',
  );
  w();
  const shown = (repo, f) => {
    const inRepo = relative(join(ROOT, REPOS[repo]), f);
    return (inRepo.startsWith('..') ? relative(ROOT, f) : inRepo).replaceAll('\\', '/');
  };
  for (const repo of REPO_ORDER.filter((r) => unplaced[r])) {
    const files = unplaced[repo];
    w(
      `- **${repo}** (${files.length}): ${files.length ? files.map((f) => `\`${shown(repo, f)}\``).join(', ') : 'không có'}`,
    );
  }
  w();
  w(`### ❌ Ticket sai trạng thái hoặc app (${badTickets.length})`);
  w();
  w(
    'Ticket ở `docs/supporting/plan/tasks/` dùng một bộ trạng thái (`todo`, `ready-for-agent`, `in-progress` trong `todo/`; `done`; `wontfix`) và `apps` chỉ gồm `backend`, `cms`, `storefront`.',
  );
  w();
  for (const line of badTickets) w(`- ${line}`);
  if (!badTickets.length) w('Không có.');
  w();
  // Finish what is open first: a repository starts a later Phase only when nothing startable is left in earlier ones.
  const ahead = [];
  for (const i of all.filter((x) => x.status === 'doing' && x.kind === 'ticket' && phaseOf(x) <= 5)) {
    const phase = phaseOf(i);
    const startable = all.filter(
      (x) => x.repo === i.repo && x.kind === 'ticket' && x.status === 'todo' && phaseOf(x) < phase && phaseOf(x) <= 5,
    );
    if (startable.length)
      ahead.push(
        `- ${i.id} ${i.ref} (Phase ${phase}) đang làm trong khi ${i.repo} còn ${startable.length} việc làm được ở Phase trước: ${startable.map((x) => x.id).join(', ')}`,
      );
  }
  w(`### Làm vượt Phase (${ahead.length})`);
  w();
  w(
    'Chỉ việc đã bắt đầu trước quy tắc 2026-12-01 (be-demo#29) được giữ; việc mới phải đợi các Phase trước của cùng repo hết việc làm được.',
  );
  w();
  for (const line of ahead) w(line);
  if (!ahead.length) w('Không có.');
  w();
  w(`### Cảnh báo (${warnings.length})`);
  w();
  for (const m of warnings) w(`- ${m}`);
  if (!warnings.length) w('Không có.');

  return { report: `${out.join('\n')}\n`, unplacedCount, badTicketCount: badTickets.length, total, postMvp };
}

// ---------- command line ----------

function main(args) {
  const flag = (name) => args.includes(name);
  const option = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const today = new Date();
  const date =
    option('--date') ??
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const { report, unplacedCount, badTicketCount, total } = buildReport({ root, date });

  if (flag('--stdout')) {
    process.stdout.write(report);
  } else {
    const planFile = join(root, 'docs/supporting/business-implementation/plan.md');
    writeFileSync(planFile, report);
    console.log(`Đã ghi ${relative(root, planFile)}: ${total.done}/${total.total} việc xong (${total.pct}%).`);
  }
  if (flag('--strict') && badTicketCount > 0) {
    console.error(
      `${badTicketCount} Ticket(s) have a status or app outside the set; see "Ticket sai trạng thái hoặc app".`,
    );
    process.exit(1);
  }
  if (flag('--strict') && unplacedCount > 0) {
    console.error(`${unplacedCount} open Ticket(s) sit outside the plan; see "Ticket mở nằm ngoài kế hoạch".`);
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main(process.argv.slice(2));
