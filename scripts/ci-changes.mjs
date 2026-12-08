#!/usr/bin/env node
// Decides which CI jobs a change needs (workspace#111). Prints `key=value` lines for $GITHUB_OUTPUT.
//
//   NX_BASE=origin/dev node scripts/ci-changes.mjs          what this branch changed since its merge base
//   NX_BASE=origin/dev FULL=true node scripts/ci-changes.mjs  every job (schedule, manual run, label ci:full)
//
// The changed files decide, not labels: a label is easy to forget and a wrong one would skip checks.
// - Markdown and installed skills are not code: a docs-only change runs the docs checks, not builds or tests.
// - Nx maps the code files to the projects they reach (`nx show projects --affected --files`), so a CMS
//   change runs the CMS jobs, not the Backend's.
// - The browser suites (CMS, Storefront production, full-stack journeys) run only when everything runs: they are
//   the slowest jobs, and the nightly run catches what they would have caught on the PR.
// - The Backend Docker image is built only when an input of the image itself changes (DOCKER_FILES): no
//   workflow deploys it, and `nest build` in the affected job already compiles every Backend change.
// - A change to the CI itself (.github/workflows, .github/actions, this script, nx-base.sh) or to the pinned Node
//   version (.nvmrc) runs everything, so it proves itself.
// - A Dependabot PR of the `framework` group (HEAD_REF, isFrameworkUpdate) runs everything: a Next or React bump
//   breaks pages, which only the browser suites see.
// - A very large change (a mass rename, a lockfile refresh across many files) also runs everything: the file
//   list travels on a command line, which has a length limit.
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const APPS = ['backend', 'cms', 'storefront', 'e2e'];

const SKILLS = /(^|\/)(\.agents|\.claude|\.github)\/skills\//;
const CI_FILES = ['scripts/ci-changes.mjs', 'scripts/nx-base.sh', '.nvmrc'];
const DOCKER_FILES = [
  'apps/backend/Dockerfile',
  'apps/backend/package.json',
  'package.json',
  'pnpm-lock.yaml',
  'pnpm-workspace.yaml',
];
// Above this many characters of file names, run everything instead of passing the list to Nx.
export const MAX_FILES_LENGTH = 20000;

/** Markdown and installed skills: read by people and agents, never built or tested by an app. */
export function isDocs(file) {
  return file.endsWith('.md') || SKILLS.test(file);
}

export function isCi(file) {
  return file.startsWith('.github/workflows/') || file.startsWith('.github/actions/') || CI_FILES.includes(file);
}

/** What the Backend Dockerfile copies before it installs and builds, and the Prisma schema it generates from. */
export function isDockerInput(file) {
  return DOCKER_FILES.includes(file) || file.startsWith('apps/backend/prisma/');
}

export function isDependency(file) {
  return file === 'pnpm-lock.yaml' || file === 'package.json' || file.endsWith('/package.json');
}

/**
 * A Dependabot PR of the `framework` group in .github/dependabot.yml (Next, React and their lint config). Such a
 * bump can break rendering that only the browser suites see (#92 broke the Storefront lint), so it runs every job
 * without waiting for `ci:full`.
 * Dependabot names a group's branch `dependabot/<ecosystem>/[<target branch>/]<group>-<hash>`.
 */
export function isFrameworkUpdate(headRef) {
  return /^dependabot\/npm_and_yarn\/(?:[^/]+\/)*framework-[0-9a-f]+$/.test(headRef ?? '');
}

/**
 * @param {object} input
 * @param {string[]} input.files                 every file the change touches
 * @param {boolean} input.full                   run every job
 * @param {string} [input.headRef]               the PR's branch, if any
 * @param {(files: string[]) => string[]} input.affected   the Nx projects these code files reach
 */
export function plan({ files, full, headRef, affected }) {
  const all = full || isFrameworkUpdate(headRef) || files.some(isCi) || files.join(',').length > MAX_FILES_LENGTH;
  const code = files.filter((file) => !isDocs(file));
  const projects = all ? APPS : code.length ? affected(code) : [];
  const out = {
    full: all,
    code_files: code.join(','),
    all_files: files.join(','),
    docs: all || files.length > 0,
    docker: all || files.some(isDockerInput),
    deps: files.some(isDependency),
  };
  for (const app of APPS) out[app] = projects.includes(app);
  out.apps = APPS.slice(0, 3).some((app) => out[app]);
  return out;
}

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).split('\n').filter(Boolean);
}

function nxAffected(files) {
  // Nx itself, not `pnpm exec`: pnpm may print a `Scope:` line on stdout before the JSON.
  const require = createRequire(import.meta.url);
  const nx = join(dirname(require.resolve('nx/package.json')), require('nx/package.json').bin.nx);
  const json = execFileSync(
    process.execPath,
    [nx, 'show', 'projects', '--affected', `--files=${files.join(',')}`, '--json'],
    {
      encoding: 'utf8',
      env: { ...process.env, NX_DAEMON: 'false' },
    },
  );
  return JSON.parse(json.trim().split('\n').at(-1));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const base = process.env.NX_BASE;
  if (!base) {
    console.error('NX_BASE is not set; run scripts/nx-base.sh first.');
    process.exit(64);
  }
  // No rename detection: a file moved from one app to another touches both. Paths unquoted, so a Vietnamese
  // file name stays as it is.
  const files = git('-c', 'core.quotePath=false', 'diff', '--name-only', '--no-renames', `${base}...HEAD`);
  const result = plan({
    files,
    full: process.env.FULL === 'true',
    headRef: process.env.HEAD_REF,
    affected: nxAffected,
  });
  for (const [key, value] of Object.entries(result)) console.log(`${key}=${value}`);
  console.error(
    `${files.length} file(s) changed; jobs: ${
      Object.entries(result)
        .filter(([, v]) => v === true)
        .map(([k]) => k)
        .join(', ') || 'none'
    }`,
  );
}
