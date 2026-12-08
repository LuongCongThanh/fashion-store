# Fashion Store workspace instructions

This repository is the pnpm/Nx monorepo for Backend, CMS, and Storefront (ADR 0009). Read [GLOSSARY.md](GLOSSARY.md), the relevant [canonical docs](docs/canonical/), and the instructions for every app you change. An app's `AGENTS.md` takes precedence within that app.

## Applications

| App        | Path               | Stack                             | Local port |
| ---------- | ------------------ | --------------------------------- | ---------- |
| Backend    | `apps/backend/`    | NestJS, Prisma, PostgreSQL, Redis | 8080       |
| CMS        | `apps/cms/`        | Vue, Vite, Nuxt UI                | 3001       |
| Storefront | `apps/storefront/` | Next.js                           | 3000       |

Use the root pnpm workspace and lockfile. Nx is package-based and uses local cache; run affected targets from the root. The full-stack suite is in `e2e/`. PostgreSQL runs on the host; `mprocs` starts Redis, Mailpit, and the apps.

## Boundaries

- Backend owns business rules, data, and the API Contract at `apps/backend/docs/openapi/openapi.json`.
- `packages/api-contract` generates the shared TypeScript types. CMS and Storefront consume it through `workspace:*`.
- Change Backend and affected consumers together in one PR. Do not add independent contract pins, app-local generated API copies, or a release/bump workflow.
- Do not move business logic, UI, database models, or app-specific helpers just to make folder trees look alike.

## Tickets and delivery

Workspace Tickets live in `docs/supporting/plan/tasks/`; see the [plan index](docs/supporting/plan/README.md) and [shared Ticket flow](docs/agents/ticket-flow.md). A Ticket may touch multiple apps and records them in `apps`. The shared process and repository layout are in [`docs/agents/`](docs/agents/).

Feature/fix/docs PRs target `dev`; `main` receives releases from `dev`. Follow [Git flow](docs/agents/git-flow.md). Do not commit, push, create a PR, rebase, merge, or archive an old repository unless the user explicitly requests that operation. Never include AI attribution in commits, PRs, reviews, or comments.

## Documentation

Workspace-level rules live in `docs/canonical/`, `docs/agents/`, and root `AGENTS.md`. App-specific rules and domain docs stay in `apps/<app>/`. `docs/supporting/` is reference material; do not treat it as canonical requirements except for an active Ticket's own acceptance criteria.

## Agent configuration

- Skills used by every app have one source in root `.agents/skills/` and mirrors in root `.claude/skills/` and `.github/skills/`. Check/sync with `node scripts/skills.mjs check` and `node scripts/skills.mjs sync`.
- Skills used by one app stay under that app's `.agents/skills/`; retain only the platform mirrors the app actually needs.
- GitHub workflows, Copilot instructions, and shared GitHub metadata live in root `.github/`. Do not recreate `apps/*/.github/`.
- Claude and Codex keep native configuration in their supported locations. Preserve app-specific hooks, rules, permissions, and settings; do not copy `settings.local.json` or machine-specific paths.
- Shared workflows live once in `docs/agents/flows/`. Platform-specific entrypoints must point to them without duplicating their process.

## Verification

Read each affected app's `AGENTS.md` and use its package scripts or Nx targets. For workspace documentation and tooling, use the relevant scripts under `scripts/`. Run focused checks first and report only checks actually completed.

## Shared AI Code Review

Whenever any agent is asked to review code, including by a slash skill such as `/code-review`, or by phrases such as "review code", "review this PR", "review this branch", "review since X", or "review the current diff":

1. Perform a read-only review.
2. Follow this section as the repository review policy; use the invoked review skill's report format unless it conflicts with this policy.
3. If a code-review skill or sub-agent is used, apply this section alongside its Standards/Spec workflow. Repository policy overrides the skill where they conflict.
4. Read the relevant Task/User Story and acceptance criteria under `docs/supporting/plan/`, applicable business rules, architecture docs, ADRs and conventions.
5. Prioritize correctness, security, data integrity, module boundaries, regressions and compatibility.
6. Report only actionable findings backed by exact code and diff evidence.
7. Separate confirmed defects from verification gaps.
8. Do not edit, create, delete, commit, push, merge or rebase during review.

## CI

`.github/workflows/ci.yml` runs only the jobs the changed files need (`scripts/ci-changes.mjs`, workspace#111) and reports them all in the one required check `CI OK`; see [quality gates](docs/canonical/testing/quality-gates.md#job-ci). `.github/workflows/pr.yml` checks the PR title, commits and body. Every job sets up Node and pnpm through `.github/actions/setup-workspace`, which reads the Node version from the root `.nvmrc`.
