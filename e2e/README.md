# Full-stack E2E

The journeys in [critical journeys](../docs/testing/critical-journeys.md), run against the real Backend, Storefront and CMS ([ADR 0003](../docs/adr/0003-full-stack-e2e-in-workspace.md)). The suite talks to the applications over HTTP and the browser only; it never imports their source.

## Run locally

Once per machine, create the suite's database (it is reset on every run, never the development one):

```bash
sudo -u postgres createdb --owner nestjs_demo fashion_store_e2e
cd e2e && npm ci && npx playwright install chromium
```

Then stop `mprocs` (the suite needs ports 8080, 3000 and 3001) and run:

```bash
cd e2e && npx playwright test
```

Playwright starts each application through `scripts/start.ts`: Redis and Mailpit with `docker compose`, then the Backend (reset `fashion_store_e2e`, seed once, build, `node dist/main`), the Storefront (`next build` with MSW off, `next start`) and the CMS (`vite build`, `vite preview`). Every test creates its own data through the Admin API with a unique tag, so tests run in parallel.

| Variable | Use |
|---|---|
| `E2E_DATABASE_URL` | Another database; default `postgresql://nestjs_demo:nestjs_demo@localhost:5432/fashion_store_e2e` |
| `E2E_SKIP_BUILD=1` | Reuse the last build of each application |
| `E2E_SKIP_INFRA=1` | Do not run `docker compose up` |
| `E2E_DB_FRESH=1` | The database was just created empty: `migrate deploy` instead of `migrate reset` |

On failure: `test-results/` holds the trace, video and screenshot; each failed test also carries the logs in `.run/<app>.log`. `npx playwright show-report` opens the HTML report.

## Layout

- `journeys/`: one spec per journey, named after its ID (`j0-browse-catalog.spec.ts`).
- `support/admin-api.ts`: creates Categories, sizes, colours, Products, Variants and Sale Prices through the Admin API.
- `support/env.ts`: ports, URLs, the seeded Admin and the Backend's environment.
- `support/test.ts`: the suite's `test`, which attaches the application logs to a failed test.

CI: `.github/workflows/e2e.yml` runs nightly on the `dev` branches of the three applications, and on PRs that change `e2e/`.
