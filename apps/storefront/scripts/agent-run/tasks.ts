/** Task discovery and selection (D11, D23; situations 1 and 2 of D21). */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { parseBlockedBy } from './spec-file';
import { isTaskKind, parseFrontmatter, type TaskKind } from './spec';
import { ticketEntry } from './ticket-file';

export const TASKS_DIR = 'docs/supporting/plan/tasks/todo';
export const TASK_DIRECTORIES = [TASKS_DIR, 'docs/supporting/plan/tasks/done', 'docs/supporting/plan/tasks/wontfix'] as const;

/** The monorepo root, two levels above the app (apps/storefront): its Tickets name their apps (workspace#22). */
export const WORKSPACE_ROOT = '../..';
/** The `apps` value that makes a workspace Ticket one this runner may run. */
export const APP = 'storefront';

export interface Task {
  /** Ticket name without `.md`, e.g. `03-product-card` */
  name: string;
  number: string;
  status: string;
  blockedBy: string[];
  kind: TaskKind | null;
  /** The file holding the frontmatter: `NN-slug.md` (one-file Ticket) or `NN-slug/spec.md` (legacy folder) */
  specPath: string;
  /** One-file Ticket (workspace ADR 0008): plan and report are merged into its sections by the runner */
  oneFile?: boolean;
  wayfinder?: boolean;
  archived?: boolean;
  /** A one-file Ticket at the workspace root (`docs/supporting/plan/tasks/` beside `apps/`), not in the app */
  rootTicket?: boolean;
  /** A workspace Ticket for other apps: never selected, read only so its status settles `blocked-by` */
  foreign?: boolean;
}

const prDir = (root: string): string => join(root, '.agent-run', 'prs');

export function recordTaskPr(root: string, task: string, url: string): void {
  const dir = prDir(root);
  mkdirSync(dir, { recursive: true });
  const file = join(dir, task);
  writeFileSync(file + '.tmp', url + '\n');
  renameSync(file + '.tmp', file);
}

/** Read only the labels field (inline or dash list), never remove decision records used by blockers. */
function isWayfinder(text: string): boolean {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '';
  const labels = /^labels:[^\n]*(?:\r?\n[ \t]*-[ \t]+[^\n]*)*/m.exec(frontmatter)?.[0] ?? '';
  return /wayfinder:/i.test(labels) || /^Type:\s*(?:research|prototype|grilling|task)\s*$/im.test(text);
}

/** The `apps` frontmatter list (`apps: [storefront, backend]` or a dash list). */
export function ticketApps(text: string): string[] {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '';
  const field = /^apps:[ \t]*([^\n]*)((?:\r?\n[ \t]*-[ \t]+[^\n]*)*)/m.exec(frontmatter);
  if (!field) return [];
  const inline = (field[1] ?? '').trim().replace(/^\[|\]$/g, '');
  const dashed = (field[2] ?? '').split(/\r?\n/).map((line) => line.replace(/^[ \t]*-[ \t]+/, ''));
  return [...inline.split(','), ...dashed].map((app) => app.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
}

/**
 * Every Ticket the runner can see: the app's own (legacy, until they move) and the workspace's one-file
 * Tickets. A workspace Ticket runs only when its `apps` names this app; the others still settle `blocked-by`.
 */
export function readTasks(repoRoot: string, workspaceRoot: string = join(repoRoot, WORKSPACE_ROOT)): Task[] {
  const tasks: Task[] = [];
  const sources = [
    { root: repoRoot, rootTicket: false },
    { root: workspaceRoot, rootTicket: true },
  ];
  for (const source of sources) {
    for (const directory of TASK_DIRECTORIES) {
      const base = join(source.root, directory);
      if (!existsSync(base)) continue;
      for (const entry of readdirSync(base).sort()) {
        const ticket = ticketEntry(base, entry);
        if (!ticket || (source.rootTicket && !ticket.oneFile)) continue;
        const { name, file: specPath, oneFile } = ticket;
        const text = readFileSync(specPath, 'utf8');
        const fm = parseFrontmatter(text);
        // A PR the runner opened is in progress until it merges; only a human sets done (one status set, workspace#22).
        const opened = fm.status === 'ready-for-agent' && existsSync(join(prDir(repoRoot), name));
        tasks.push({
          name,
          number: /^(\d+)/.exec(name)?.[1] ?? name,
          status: opened ? 'in-progress' : (fm.status ?? 'todo'),
          blockedBy: parseBlockedBy(text),
          kind: isTaskKind(fm.kind) ? fm.kind : null,
          specPath,
          oneFile,
          wayfinder: isWayfinder(text),
          archived: directory !== TASKS_DIR,
          ...(source.rootTicket ? { rootTicket: true, foreign: !ticketApps(text).includes(APP) } : {}),
        });
      }
    }
  }
  return tasks.sort((a, b) => a.name.localeCompare(b.name));
}

export interface Selection {
  task: Task | null;
  /** Situation 2: ready tasks skipped because a `blocked-by` is not `done` */
  skipped: { name: string; waitingFor: string[] }[];
}

export function selectTask(tasks: Task[], only?: string): Selection {
  const status = new Map(tasks.map((t) => [t.name, t.status]));
  const skipped: Selection['skipped'] = [];
  for (const t of tasks) {
    if (t.archived || t.foreign || t.wayfinder || t.status !== 'ready-for-agent') continue;
    if (only !== undefined && t.number !== only && t.name !== only) continue;
    const waitingFor = t.blockedBy.filter((b) => status.get(b) !== 'done');
    if (waitingFor.length > 0) {
      skipped.push({ name: t.name, waitingFor });
      continue;
    }
    return { task: t, skipped };
  }
  return { task: null, skipped };
}

/** The ticket file of `task` inside a checkout (the branch copy written at checkout). */
export function ticketPathIn(worktree: string, task: Task): string {
  const root = task.rootTicket ? join(worktree, WORKSPACE_ROOT) : worktree;
  return task.oneFile ? join(root, TASKS_DIR, `${task.name}.md`) : join(root, TASKS_DIR, task.name, 'spec.md');
}

/**
 * The ticket file agents read (AGENT_TASK_FILE). The guard keeps an agent inside the app checkout, so a workspace
 * Ticket is read from a copy in its work directory, refreshed before every agent call (`refreshTicketCopy`).
 */
export function agentTicketPath(task: Task, taskDir: string): string {
  return task.rootTicket ? join(taskDir, 'ticket.md') : task.specPath;
}

/**
 * Where agents write plan.md, report.md and metric.md (AGENT_TASK_DIR). A one-file Ticket keeps them in the
 * gitignored `.agent-run/<task>/`, and the runner copies them into the ticket file; a legacy Ticket uses its folder.
 */
export function taskDirIn(worktree: string, task: Task): string {
  return task.oneFile ? join(worktree, '.agent-run', task.name) : join(worktree, TASKS_DIR, task.name);
}

export const slugOf = (name: string): string => name.replace(/^\d+-/, '');

// Branch prefixes of the shared Git flow (docs/agents/git-flow.md): feature, fix, chore, docs, hotfix.
const TYPE_BY_KIND: Record<TaskKind, string> = { ui: 'feature', logic: 'feature', refactor: 'chore', docs: 'docs' };

/** `<type>/<NN>-<slug>` (D32) with type derived from `kind`. */
export function branchFor(task: Task): string {
  return `${task.kind ? TYPE_BY_KIND[task.kind] : 'feature'}/${task.name}`;
}
