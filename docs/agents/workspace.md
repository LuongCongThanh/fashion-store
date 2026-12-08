# Fashion Store workspace

Fashion Store is one pnpm/Nx monorepo. The applications live under `apps/`; shared packages live under `packages/`; full-stack tests live under `e2e/`.

| Application | Path               | Stack                             |
| ----------- | ------------------ | --------------------------------- |
| Backend     | `apps/backend/`    | NestJS, Prisma, PostgreSQL, Redis |
| CMS         | `apps/cms/`        | Vue, Vite, Nuxt UI                |
| Storefront  | `apps/storefront/` | Next.js                           |

## API Contract

Backend owns the API Contract in `apps/backend/docs/openapi/openapi.json`. `packages/api-contract` generates the shared TypeScript types from that file; CMS and Storefront consume the package through `workspace:*`.

A change to the API Contract and the consumer changes it requires belong in the same PR. Do not pin consumers to a separately released snapshot, keep app-specific generated copies, or add a contract-bump workflow.

## Workspace checks

- pnpm owns one workspace and lockfile at the repository root.
- Nx owns project dependencies, affected selection, and local task caching. Run targets from the root with `pnpm exec nx`.
- `e2e/` is a workspace project and covers real full-stack journeys; app tests remain with their owning app.
- Keep business rules and runtime behavior in the owning app. Share only narrow interfaces with real consumers.

## Working across applications

A Ticket may change Backend, CMS, Storefront, and shared packages in one PR. List affected apps in the Ticket's `apps` field and update every consumer of a changed API Contract in that PR. Use `blocked-by` for work that must land first; do not model application dependencies as cross-repository blockers.

The shared process and repository layout are in [ticket-flow](ticket-flow.md), [git-flow](git-flow.md), and [docs-structure](docs-structure.md). The architecture decision is [ADR 0009](../canonical/adr/0009-monorepo-pnpm-nx.md).
