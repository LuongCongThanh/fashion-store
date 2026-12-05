# Fashion Store workspace: agent instructions

This is the coordination repository for three separate application repositories. Read [GLOSSARY.md](GLOSSARY.md) for the names used here and [docs/adr/](docs/adr/) for why the workspace is shaped this way.

## Layout

| Application | Folder (its own git repository) | Stack | Package manager | Local port |
|---|---|---|---|---|
| Backend | `be-demo/` | NestJS, Prisma, PostgreSQL, Redis | npm | 8080 |
| CMS | `cms/` | Vue, Vite, Nuxt UI | npm | 3001 |
| Storefront | `fe-ecommerce-nike-style/` | Next.js | pnpm | 3000 |

- This repository never contains application code. The three folders are ignored here. One exception: the full-stack E2E suite in `e2e/` (ADR 0003), which only drives the running applications over HTTP and the browser. Commit application changes inside the application's own repository.
- From plan to a done Ticket (statuses per repository, who may do what, the 12 steps): [shared/agents/ticket-flow.md](shared/agents/ticket-flow.md).
- Each application repository has its own `AGENTS.md` / `CLAUDE.md`. Git flow, commit rules and PR template are the same everywhere (ADR 0005). **Once you work inside an application folder, its rules win over this file.**
- Every application PR targets `dev` and merges with a squash; releases go `dev → main` with a merge commit. The full flow is [shared/agents/git-flow.md](shared/agents/git-flow.md).
- The Backend rejects commit messages that name AI tools or carry AI attribution lines. Write "every agent" instead of a tool name.

## Running locally

- `mise install`: pinned tools (Node, pnpm, mani, mprocs). Each application still uses its own `.nvmrc`.
- `mprocs`: starts Redis and Mailpit (`docker compose`) and all three applications.
- PostgreSQL runs natively on the machine, not in Docker. Do not start `be-demo/docker-compose.yml` alongside this workspace's compose file: both bind Redis on 6379.
- Mailpit shows every email the Backend sends: http://localhost:8025.

## Working across repositories

- `mise exec -- mani run status --all`, `mise exec -- mani run pull --all`, `mise exec -- mani run dev --all`, `mise exec -- mani run install --all`, `mise exec -- mani run audit --all` (see `mani.yaml`).
- Before a change that touches more than one application, check every affected repository is clean (`mise exec -- mani run status --all`), and give each one its own branch and PR.
- The API Contract flow (Contract Versions, Breaking Changes, merge order for a feature that spans the Backend and a consumer) is in [shared/agents/workspace.md](shared/agents/workspace.md). Follow it exactly.

## Testing

- The testing strategy for all three applications (risk levels, FE/BE responsibility, full-stack journeys, gates, audit) is in [docs/testing/](docs/testing/README.md). Each application keeps its own strategy and traceability in its repository.

## Shared files

- `shared/skills.txt` lists the skills every repository gets. Every file in `shared/agents/` (`workspace.md`, `docs-structure.md`, `git-flow.md`, `ticket-flow.md`) is copied to `docs/agents/` in each repository.
- `shared/agents/docs-structure.md` is the folder layout every repository's `docs/` follows: canonical docs in `docs/canonical/`, supporting docs in `docs/supporting/` (ADR 0004, ADR 0007).
- To change them, edit this repository and open its PR. After it merges, the user runs `bash scripts/sync.sh --pr`, which opens or updates one Sync PR per repository; run it yourself only when the user asks (`git-flow.md`, workspace section).
- `shared/git/` holds the one Git flow's tooling (hooks, commitlint config, `git-policy.mjs`, PR template, PR title and body workflows, Dependabot config); `scripts/sync.sh` copies it into each repository (ADR 0005). The flow itself is `shared/agents/git-flow.md`. Do not edit the copies in an application: the daily `Workspace` workflow runs `scripts/sync.sh --check` and fails on drift.
