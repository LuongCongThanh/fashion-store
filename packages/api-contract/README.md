# @fashion-store/api-contract

TypeScript types of the Backend API Contract, generated from [`apps/backend/docs/openapi/openapi.json`](../../apps/backend/docs/openapi/openapi.json). CMS and Storefront depend on it with `workspace:*` and import it with `import type` from their own `shared/api/generated/` file.

- `dist/` is not committed. `pnpm install` builds it (`prepare`); Nx builds it before the consumers' lint, typecheck, test and build.
- Rebuild by hand after regenerating the contract: `pnpm exec nx run api-contract:build`.
- A Breaking Change to the contract makes a consumer's typecheck fail in the same PR, so the PR fixes the consumer too.
