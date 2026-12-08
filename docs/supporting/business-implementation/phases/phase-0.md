# Phase 0 — Foundation and decisions

**Goal:** each application and the workspace gets the foundation its Features need, and the business decisions that later Phases depend on are made. Decided on 2026-12-01: **an application finishes its Phase 0 Work Items before it starts any Feature.** The audit enforces this through its "Làm vượt Phase" rule, application by application.

```mermaid
flowchart LR
    subgraph BE["Backend"]
        B1["CI runs e2e (58)"] --> B2["e2e gaps (59–64)"]
        B3["users owner (57)"]
    end
    subgraph CMS["CMS"]
        C1["shared API Contract types"] --> C6
        C4["04d"] --> C5["05a–05d"] --> C6["06 typed"] --> C7["07 Products pilot"] --> C8["08 Categories"]
        C7 --> C9["09 Accounts"] --> C10["10 Vouchers"]
        C6 --> CN["no-contract call-sites"]
        CX["Node 24 · UI01 · UI02"]
    end
    subgraph SF["Storefront"]
        S1["API client (54)"] --> S2["mock boundary (55)"]
        S3["#33"]
    end
    subgraph WS["Workspace"]
        W1["e2e suite (01)"]
    end
    D["Decisions: #52, cms#05/07, cms#01/07"]
    B2 --> W1
```

What counts as a foundation, and the two exceptions to "foundation first" (be-demo#29, be-demo#54): [definition of done](../rules.md#foundation) and [order of work](../rules.md#order-of-work). Which Features each foundation unblocks: [below](#foundations-and-the-features-they-unblock).

## Work breakdown

| ID                  | Module     | Repo       | Work                                                                                                                                                                                                      | Ticket                    | Carry-over | Feature  |
| ------------------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ---------- | -------- |
| P0-CON-BE           | Contract   | Backend    | Backend OpenAPI is the source for the generated API Contract types shared by the workspace                                                                                                                | API CONTRACT              | yes        | —        |
| P0-CI-BE            | Foundation | Backend    | The existing `e2e-test` CI job gets Redis, becomes a required check, and reports contract operations no e2e exercises; shared e2e fixtures                                                                | [be-demo#58][be-58]       |            | —        |
| P0-TST-BE-CART      | Foundation | Backend    | e2e: cart (Guest cookie, Customer, merge, limits, availability)                                                                                                                                           | [be-demo#59][be-59]       |            | F08      |
| P0-TST-BE-PRC       | Foundation | Backend    | e2e: Sale Price and Voucher admin                                                                                                                                                                         | [be-demo#60][be-60]       |            | F03, F07 |
| P0-TST-BE-INV       | Foundation | Backend    | e2e: inventory adjust, count, confirm over HTTP                                                                                                                                                           | [be-demo#61][be-61]       |            | —        |
| P0-TST-BE-IDN       | Foundation | Backend    | e2e: Google login, `/me`, addresses, roles and role assignment                                                                                                                                            | [be-demo#62][be-62]       |            | F05, F06 |
| P0-TST-BE-CHK       | Foundation | Backend    | e2e: checkout concurrency (last unit, concurrent double submit, changed price/stock)                                                                                                                      | [be-demo#63][be-63]       |            | —        |
| P0-CHK-BE-75        | Checkout   | Backend    | The quote fingerprint leaves stock out, so one order does not make every other open quote stale (found by be-demo#63)                                                                                     | [be-demo#75][be-75]       |            | F09      |
| P0-TST-BE-IMG       | Foundation | Backend    | e2e: Product image presign → attach → primary → delete                                                                                                                                                    | [be-demo#64][be-64]       |            | F02      |
| P0-CON-BE-CART      | Contract   | Backend    | Declare `X-Cart-Session` in Backend OpenAPI and regenerate the shared API Contract types                                                                                                                  | [be-demo#66][be-66]       |            | F08      |
| P0-CON-BE-GUARD     | Contract   | Backend    | CI flags unintended OpenAPI changes; consumers are typechecked against the shared API Contract                                                                                                            | [be-demo#68][be-68]       |            | —        |
| P0-IDN-BE-57        | Foundation | Backend    | Decide and enforce the owner of the `users` table                                                                                                                                                         | [workspace#39][be-57]     | yes        | F05      |
| P0-RET-BE           | Returns    | Backend    | Design the after-delivery rules that be-demo#33 and #34 depend on                                                                                                                                         | [be-demo#52][be-52]       | yes        | F16      |
| P0-FND-CMS-01       | Foundation | CMS        | Restructure: inventory and baseline                                                                                                                                                                       | [cms#06/01][cms-06-01]    | yes        | —        |
| P0-FND-CMS-02       | Foundation | CMS        | Restructure: naming and boundaries                                                                                                                                                                        | [cms#06/02][cms-06-02]    | yes        | —        |
| P0-FND-CMS-03       | Foundation | CMS        | Restructure: Backend HTTP foundation                                                                                                                                                                      | [cms#06/03][cms-06-03]    | yes        | —        |
| P0-FND-CMS-04       | Foundation | CMS        | Restructure: shared, i18n, testing                                                                                                                                                                        | [cms#06/04][cms-06-04]    | yes        | —        |
| P0-FND-CMS-04D      | Foundation | CMS        | Restructure: styles and PWA                                                                                                                                                                               | [cms#06/04d][cms-06-04d]  | yes        | —        |
| P0-FND-CMS-05A      | Foundation | CMS        | Restructure: runtime, providers, QueryClient factory                                                                                                                                                      | [cms#06/05a][cms-06-05a]  | yes        | —        |
| P0-FND-CMS-05B      | Foundation | CMS        | Restructure: session into `integrations/backend/session`                                                                                                                                                  | [cms#06/05b][cms-06-05b]  | yes        | —        |
| P0-FND-CMS-05C      | Foundation | CMS        | Restructure: auth module and its public entry, every consumer moved                                                                                                                                       | [cms#06/05c][cms-06-05c]  | yes        | —        |
| P0-FND-CMS-05D      | Foundation | CMS        | Restructure: layouts and router                                                                                                                                                                           | [cms#06/05d][cms-06-05d]  | yes        | —        |
| P0-FND-CMS-06       | Foundation | CMS        | Typed endpoint proof; every auth/session call typed                                                                                                                                                       | [cms#06/06][cms-06-06]    | yes        | —        |
| P0-CON-CMS          | Contract   | CMS        | Use generated API Contract types and fix consumer type errors                                                                                                                                             | [cms#08/01][cms-08-01]    |            | —        |
| P0-CAT-CMS-PILOT    | Catalog    | CMS        | Restructure: Products pilot                                                                                                                                                                               | [cms#06/07][cms-06-07]    | yes        | F02, F03 |
| P0-CAT-CMS-OPT      | Catalog    | CMS        | Restructure: Categories and options                                                                                                                                                                       | [cms#06/08][cms-06-08]    | yes        | F01      |
| P0-IDN-CMS-09       | Identity   | CMS        | Restructure: accounts and roles (API already in v0.7.1)                                                                                                                                                   | [cms#06/09][cms-06-09]    | yes        | F05      |
| P0-VCH-CMS-10       | Voucher    | CMS        | Restructure: Vouchers (API already in v0.7.1)                                                                                                                                                             | [cms#06/10][cms-06-10]    | yes        | F07      |
| P0-FND-CMS-NOCON    | Foundation | CMS        | Mark the 10 no-contract call-sites `blocked-no-contract`, keep them hidden, refresh the API checklist paths                                                                                               | [cms#08/02][cms-08-02]    |            | —        |
| P0-FND-CMS-NODE     | Foundation | CMS        | Upgrade the CMS to Node 24 like the Backend and Storefront                                                                                                                                                | [cms#08/03][cms-08-03]    | yes        | —        |
| P0-FND-CMS-UI01     | Foundation | CMS        | UI hardening: reconcile the inventory baseline                                                                                                                                                            | [cms#01/01][cms-01-01]    | yes        | —        |
| P0-FND-CMS-UI02     | Foundation | CMS        | UI hardening: shared formatters                                                                                                                                                                           | [cms#01/02][cms-01-02]    | yes        | —        |
| P0-ORD-CMS          | Orders     | CMS        | List what the CMS needs from the Tier 1 API contract                                                                                                                                                      | [cms#05/07][cms-05-07]    | yes        | —        |
| P0-CAT-CMS-DEC04    | Catalog    | CMS        | Decide the Category visibility and product filter contract (resolved 2026-11-19)                                                                                                                          | [category-e2e/04][cat-04] | yes        | —        |
| P0-CAT-CMS-DEC05    | Catalog    | CMS        | Decide Category management and ordering (resolved 2026-11-19)                                                                                                                                             | [category-e2e/05][cat-05] | yes        | —        |
| P0-CAT-CMS-DEC07    | Catalog    | CMS        | Decide the Category auto-translation lifecycle (resolved 2026-11-19)                                                                                                                                      | [category-e2e/07][cat-07] | yes        | —        |
| P0-CAT-CMS-UI       | Catalog    | CMS        | Approve the Product list reference design                                                                                                                                                                 | [workspace#70][cms-01-07] | yes        | —        |
| P0-FND-SF-API       | Foundation | Storefront | Use shared API Contract types; one `/api/v1` client: auth header, one refresh on 401, cookie, per-request SSR session                                                                                     | [storefront#54][sf-54]    |            | —        |
| P0-FND-SF-MOCK      | Foundation | Storefront | No MSW in a production build; Playwright project on a real Backend                                                                                                                                        | [storefront#55][sf-55]    |            | —        |
| P0-FND-SF-33        | Foundation | Storefront | Remove the `/admin` guard from the proxy                                                                                                                                                                  | [storefront#33][sf-33]    | yes        | —        |
| P0-E2E-WS           | E2E        | Workspace  | Build the `e2e/` suite: runner, start-up script, reset, seed, artifacts, nightly ([ADR 0003][adr-3])                                                                                                      | [workspace#01][ws-01]     |            | —        |
| P0-FND-BE-WIN       | Foundation | Backend    | `agents:check` and its pre-commit hook pass on a Windows checkout without symlinks; Windows CI job                                                                                                        | [be-demo#67][be-67]       |            | —        |
| P0-FND-BE-WIN-TEST  | Foundation | Backend    | `npm test` passes on Windows (oxlint spawn, hook path), so pushes from Windows need no `--no-verify`                                                                                                      | [be-demo#78][be-78]       |            | —        |
| P0-FND-CMS-TEST     | Foundation | CMS        | Stabilise slow tests that hit the 5 s timeout (`eslint.config.spec.ts`, `ProductListView.spec.ts`)                                                                                                        | [cms#08/04][cms-08-04]    |            | —        |
| P0-FND-CMS-UICHECK  | Foundation | CMS        | Guide to run the CMS locally and check the UI with a real login; Playwright MCP output in the repo                                                                                                        | [cms#08/05][cms-08-05]    |            | —        |
| P0-FND-SF-WIN       | Foundation | Storefront | Tooling tests pass on Windows; Windows CI job                                                                                                                                                             | [storefront#56][sf-56]    |            | —        |
| P0-FND-SF-FLAKY     | Foundation | Storefront | Backend client timeout/abort test no longer hangs under load                                                                                                                                              | [workspace#99][sf-58]     |            | —        |
| P0-FND-SF-STRUCT    | Foundation | Storefront | Screen code of every shop route in its route `_lib`, feature folders only where a category has two or more, one protected layout; before 50–53                                                            | [storefront#59][sf-59]    |            | —        |
| P0-FND-SF-LIST      | Foundation | Storefront | One catalog listing results module for `/products` and `/categories/[slug]`; category page translated                                                                                                     | [workspace#100][sf-60]    |            | —        |
| P0-FND-SF-I18N      | Foundation | Storefront | Mutation toasts and reservation errors through next-intl                                                                                                                                                  | [workspace#101][sf-61]    |            | —        |
| P0-FND-SF-SEO       | Foundation | Storefront | Site search JSON-LD points at `/search`                                                                                                                                                                   | [workspace#102][sf-62]    |            | —        |
| P0-FND-SF-GITENV    | Foundation | Storefront | Git tests strip the `GIT_*` variables a hook sets, so a push from a worktree neither fails nor writes into the real repository                                                                            | [workspace#103][sf-63]    |            | —        |
| P0-FND-SF-AUTHLIB   | Foundation | Storefront | Screen code of the `(auth)` routes in one group-level `(auth)/_lib`; `src/modules/auth` keeps the session, store and service; before 50                                                                   | [storefront#64][sf-64]    |            | —        |
| P0-FND-SF-BACKEND   | Foundation | Storefront | Backend code placed by who uses it (ADR 0004): `src/shared/api/` for what several routes use, route `_lib` for one route, MSW in `src/testing/msw/`; no `src/integrations` or `src/layouts`; before 50–53 | [storefront#65][sf-65]    |            | —        |
| P0-FND-WS-AUDIT     | Foundation | Workspace  | Tests for `scripts/audit.mjs`, on Linux and Windows                                                                                                                                                       | [workspace#02][ws-02]     |            | —        |
| P0-FND-WS-SYNC      | Foundation | Workspace  | Open sync PRs when `shared/` changes; one source for required checks; alert on red scheduled runs                                                                                                         | [workspace#03][ws-03]     |            | —        |
| P0-SKL-WS           | Foundation | Workspace  | `sync.sh` lists the shared skill folders in every repository's `.prettierignore` (Storefront ADR 0002)                                                                                                    | [workspace#09][ws-09]     |            | —        |
| P0-FND-WS-AGENTDOCS | Foundation | Workspace  | Shared Ticket conventions, PR draft and stacked-PR rules, CI job table                                                                                                                                    | [workspace#04][ws-04]     |            | —        |
| P0-FND-WS-DOCS      | Foundation | Workspace  | Local `docs:check` for the workspace                                                                                                                                                                      | [workspace#05][ws-05]     |            | —        |
| P0-FND-WS-DOCTOR    | Foundation | Workspace  | `scripts/doctor` checks the developer machine                                                                                                                                                             | [workspace#06][ws-06]     |            | —        |
| P0-DOC-WS           | Foundation | Workspace  | Shared ADR format (frontmatter `status`, `date`, `implementation`); workspace docs match the repo; private data out of public docs                                                                        | [workspace#07][ws-07]     |            | —        |
| P0-DOC-WS-MOVE      | Foundation | Workspace  | Move the workspace `docs/` to `canonical/` and `supporting/` (ADR 0007)                                                                                                                                   | [workspace#08][ws-08]     |            | —        |
| P0-DOC-WS-LANG      | Foundation | Workspace  | Translate `docs/supporting/business-implementation/` to Vietnamese (ADR 0007 language rule)                                                                                                               | [workspace#10][ws-10]     |            | —        |
| P0-DOC-CONS-RULES   | Foundation | Workspace  | Shared docs rules per ADR 0008: six document types, one-file Tickets, no archive in the tree                                                                                                              | [workspace#11][ws-11]     |            | —        |
| P0-DOC-CONS-TOOL    | Foundation | Workspace  | `audit.mjs` reads one-file Tickets; script to migrate Tickets and archives (ADR 0008)                                                                                                                     | [workspace#12][ws-12]     |            | —        |
| P0-DOC-CONS-SF-RUN  | Foundation | Storefront | `agent-run` writes into the sections of the Ticket file instead of `plan.md`/`report.md`/`metric.md` (ADR 0008)                                                                                           | NEW                       |            | —        |
| P0-DOC-CONS-BE      | Foundation | Backend    | Migrate Tickets to one file each and delete the archive (ADR 0008)                                                                                                                                        | NEW                       |            | —        |
| P0-DOC-CONS-CMS     | Foundation | CMS        | Turn efforts and issues into one-file Tickets with frontmatter status; delete the archive (ADR 0008)                                                                                                      | NEW                       |            | —        |
| P0-DOC-CONS-SF      | Foundation | Storefront | Migrate Tickets to one file each (ADR 0008)                                                                                                                                                               | NEW                       |            | —        |
| P0-DOC-CONS-WS      | Foundation | Workspace  | Workspace Tickets to one file; Phase links updated; folder Tickets dropped from `audit.mjs` (ADR 0008)                                                                                                    | [workspace#13][ws-13]     |            | —        |
| P0-MONO-DEV         | Foundation | Workspace  | Workspace gets `dev` as default branch; hanging branches resolved; CMS #179 closed (ADR 0009 step 0)                                                                                                      | [workspace#14][ws-14]     |            | —        |
| P0-MONO-IMPORT      | Foundation | Workspace  | Backend, CMS and Storefront histories imported into `apps/*`; CI green per app (ADR 0009 step 1)                                                                                                          | [workspace#15][ws-15]     |            | —        |
| P0-MONO-PNPM        | Foundation | Workspace  | One pnpm workspace and lockfile; Backend and CMS off npm (ADR 0009 step 2)                                                                                                                                | [workspace#16][ws-16]     |            | —        |
| P0-MONO-NX          | Foundation | Workspace  | Nx, shared `packages/api-contract`, `nx affected` CI, `e2e` as an Nx project (ADR 0009 step 3)                                                                                                            | [workspace#17][ws-17]     |            | —        |
| P0-MONO-CLEANUP     | Foundation | Workspace  | Remove polyrepo tooling and rewrite flows for one repo; old-repository archival remains out of scope (ADR 0009 step 4)                                                                                    | [workspace#18][ws-18]     |            | —        |
| P0-MONO-GIT         | Foundation | Workspace  | Shared Git tooling (policy, PR checks, Dependabot) at the root; sync removed (ADR 0009 step 4)                                                                                                            | [workspace#19][ws-19]     |            | —        |
| P0-MONO-CONTRACT    | Foundation | Workspace  | Contract Version workflows and scripts removed; leftover app `.github` files merged into the root (ADR 0009 step 4)                                                                                       | [workspace#20][ws-20]     |            | —        |
| P0-MONO-SKILLS      | Foundation | Workspace  | Shared skills installed once at the root; app agent tooling works in the monorepo (ADR 0009 step 4)                                                                                                       | [workspace#21][ws-21]     |            | —        |
| P0-MONO-TICKETS     | Foundation | Workspace  | Every tool reads workspace Tickets by their `apps`, with one status set (ADR 0009 step 4)                                                                                                                 | [workspace#22][ws-22]     |            | —        |
| P0-MONO-TICKET-MOVE | Foundation | Workspace  | Open app Tickets moved to the root with new numbers (ADR 0009 step 4)                                                                                                                                     | [workspace#24][ws-24]     |            | —        |
| P0-MONO-FLOWS       | Foundation | Workspace  | Agent flows, AGENTS.md, GLOSSARY and ADR notes rewritten for one repo; `shared/` removed (ADR 0009 step 4)                                                                                                | [workspace#23][ws-23]     |            | —        |
| P0-CI-GUARD         | Foundation | Workspace  | Framework updates get their own Dependabot PR and the browser suites; hotfix and branch-protection rules written after #92                                                                                | [workspace#113][ws-113]   |            | —        |
| P0-CI-CLASSIFY      | Foundation | Workspace  | One classifier for changed files, shared by the hooks, the PR checks and CI                                                                                                                               | [workspace#114][ws-114]   |            | —        |
| P0-DOC-BE           | Foundation | Backend    | ADRs in the shared format with implementation status; canonical docs that contradict the code fixed or marked not implemented                                                                             | [be-demo#85][be-85]       |            | —        |
| P0-CLK-BE           | Foundation | Backend    | `Clock` port for time-based rules (ADR 0016)                                                                                                                                                              | [workspace#54][be-86]     |            | —        |
| P0-CHK-BE-87        | Checkout   | Backend    | Checkout locks the cart and sets `CHECKED_OUT` after the order (ADR 0009; found by be-demo#85)                                                                                                            | [workspace#55][be-87]     |            | F09      |
| P0-CHK-BE-92        | Checkout   | Backend    | Drop the unused `PaymentModule` import from `CheckoutModule` (found by be-demo#85; `wontfix` if be-demo#29 part 02 starts first)                                                                          | [workspace#60][be-92]     |            | F09      |
| P0-DOC-CMS-01       | Foundation | CMS        | ADRs in the shared format                                                                                                                                                                                 | [cms#11/01][cms-11-01]    |            | —        |
| P0-DOC-CMS-02       | Foundation | CMS        | Canonical docs match the code                                                                                                                                                                             | [cms#11/02][cms-11-02]    |            | —        |
| P0-DOC-CMS-03       | Foundation | CMS        | Root files in Vietnamese; hooks described as they run                                                                                                                                                     | [cms#11/03][cms-11-03]    |            | —        |
| P0-DOC-CMS-04       | Foundation | CMS        | Ticket status and index headers                                                                                                                                                                           | [cms#11/04][cms-11-04]    |            | —        |
| P0-DOC-CMS-05       | Foundation | CMS        | Tests for the 7 mappers without a spec (ADR 0005)                                                                                                                                                         | [workspace#86][cms-11-05] |            | —        |
| P0-DOC-CMS-06       | Foundation | CMS        | Decide the open umbrella issue of cms#10                                                                                                                                                                  | [cms#11/06][cms-11-06]    |            | —        |
| P0-DOC-CMS          | Foundation | CMS        | Docs normalization parent Ticket (cms#11): closes when workspace#86 is done                                                                                                                               | [workspace#85][ws-85]     | yes        | —        |
| P0-DOC-SF           | Foundation | Storefront | ADRs in the shared format; root files and canonical docs no longer point at removed folders                                                                                                               | [storefront#79][sf-79]    |            | —        |
| P0-FND-BE-CIGROUP   | Foundation | Backend    | CI runs only the checks a PR's change group needs (`git-policy.mjs group`), via a changes job and per-job `if`, so required checks still report; scripts the build or tests call count as code            | NEW                       |            | —        |
| P0-FND-CMS-CIGROUP  | Foundation | CMS        | Same as P0-FND-BE-CIGROUP for the CMS CI                                                                                                                                                                  | NEW                       |            | —        |
| P0-FND-SF-CIGROUP   | Foundation | Storefront | Same as P0-FND-BE-CIGROUP for the Storefront CI (tooling group runs `lint:tooling`, `test:tooling`, scripts typecheck)                                                                                    | NEW                       |            | —        |

## Foundation checklists

The [Audit report](../plan.md#phase-0) tracks Ticket status. The checklist below tracks acceptance evidence, including any follow-up still needed after a Ticket is done.

### Backend

- [x] The `e2e-test` CI job runs with PostgreSQL and Redis on every PR and is a required check. Evidence: be-demo#190 (Redis service); `e2e-test` is required on `dev` and `main` (branch protection, 2026-12-02).
- [x] Pre-monorepo evidence: every operation of the latest Contract Version had at least one happy-path e2e test; the CI report listed none missing. Evidence: be-demo#77 (PR #205): `e2e:contract-report` showed 102/102. Permission and validation cases per operation belong to Feature Done, not to this foundation (decided 2026-12-02).
- [x] Cart/Quote/COD race and idempotency cases pass. Evidence: be-demo#63 ([report][be-63-report], PR #200): the stale-quote, double-submit and last-unit cases pass; [be-demo#75][be-75] (PR #204) took stock out of the quote fingerprint, and the "many buyers" case (2 units, five concurrent orders, two placed) now runs and passes.
- [ ] The `users` table owner (the `identity` module, decided 2026-12-02) is recorded in an ADR and enforced by lint or test.

### CMS

- [x] cms#06/04d–10 merged (09 and 10 joined Phase 0 on 2026-12-01: their API is published). Evidence: cms#128 (04d), #129 (05a), #132 (05b), #133 (05c), #134 (05d), #139 (06), #140 (07), #141 (08), #142 (09), #143 (10).
- [x] A moved endpoint goes through `ContractClient`, so a wrong path, body or response fails `typecheck`. `HasPaths` stays `false` on purpose so endpoints not moved yet still run (cms#06/06). Evidence: cms#139.
- [x] Every call-site to a published endpoint is typed; every other call-site is `blocked-no-contract` and hidden. Evidence: cms#139–#143, cms#08/02. One known exception: the hidden inventory screen still calls `/inventory/{id}/adjustments` untyped although `POST /admin/inventory/{variantId}/adjust` is published; it is typed when the CMS inventory slice (cms#06/11–15) starts (decided 2026-12-02).
- [x] Pre-monorepo evidence: CMS pinned the latest Contract Version; `gen:api` left no diff. Evidence: cms#122 (`openapi-v0.9.0`).
- [x] Node 24 locally and in CI. Evidence: cms#123.
- [x] The API contract checklist matches today's source paths. Evidence: cms#126.

### Storefront

- [x] Pre-monorepo evidence: Storefront pinned the latest Contract Version; the CI drift check passed. Evidence: storefront#186 (`openapi-v0.9.0`, `openapi-contract` job).
- [x] One `/api/v1` client exists, with tests for refresh, cookie and SSR session isolation; catalog goes through it. The other modules (auth, cart, checkout, orders, profile, address) move to it in the Phase 2 Features P2-IDN-SF → P2-CRT-SF → P2-CHK-SF → P2-ORD-SF (decided 2026-12-02). Evidence: storefront#186.
- [x] An automated check proves a production build contains no MSW. Evidence: storefront#188 (`check:no-msw` in the CI `build` and `production-browser` jobs).
- [x] A Playwright project runs against a local Backend. Evidence: storefront#188 (`test:e2e:real-backend`).
- [x] The `/admin` guard is gone. Wishlist stays visible; it gets its API later (F23). Evidence: storefront#185.

### Workspace

- [x] `e2e/` starts the three applications in production build with MSW off, resets and seeds the database, and stores trace, video and logs on failure. Evidence: workspace#34.
- [x] The nightly workflow runs it. J0 runs; a J0 failure is filed against Feature F04, not this Phase. Evidence: workflow `E2E` (workspace#34); the out-of-stock part of J0 is `fixme` until the PDP availability UX decision.

## Decisions

Phase 0 closes when the [Phase 0 decisions map](../../plan/initiatives/phase-0-decisions/map.md) has no open ticket and [be-demo#52][be-52] (after-delivery design) is done.

## Foundations and the Features they unblock

| Foundation                              | Work Items                                                                                     | Unblocks                                                      | Why it is needed                                                                                                                                                                                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CMS typed boundary**                  | P0-FND-CMS-05, P0-FND-CMS-06                                                                   | every CMS Feature: F01, F02, F03, F05, F07, F10, F12, F19–F21 | Turns on `HasPaths`; until then no CMS call meets Feature Done condition 2                                                                                                                                                                                     |
| CMS module restructure                  | cms#06/07–10 in Phase 0; 11–15 before their module is integrated                               | the Feature of that module                                    | A module is restructured once its API is published, so no screen moves twice                                                                                                                                                                                   |
| **Shared API Contract types**           | P0-CON-BE, P0-CON-CMS, P0-FND-SF-API                                                           | F01 (images, translations), F06, F08, F09, F10                | Backend OpenAPI generates the types CMS and Storefront consume from the workspace package                                                                                                                                                                      |
| **Full-stack E2E suite**                | P0-E2E-WS                                                                                      | every Feature with a journey                                  | Feature Done condition 3 has nowhere to run                                                                                                                                                                                                                    |
| **Storefront off MSW**                  | P0-FND-SF-API, P0-FND-SF-MOCK; then the Features P2-IDN-SF → P2-CRT-SF → P2-CHK-SF → P2-ORD-SF | F06, F08, F09, F11                                            | Old paths and the MSW session must go from the shipped code path                                                                                                                                                                                               |
| **Backend e2e for published endpoints** | P0-CI-BE, P0-TST-BE-CART, -PRC, -INV, -IDN, -CHK, -IMG                                         | F02, F03, F05, F06, F07, F08                                  | Covers what is published but tested only by unit tests, or not tested at all: cart, Sale Price, Voucher CRUD, inventory adjust/count over HTTP, Google login, `/me`, addresses, roles, image presign. Also covers the old Phase 1 item "verify Cart/Quote/COD" |
| Backend boundary cleanup                | be-demo#56                                                                                     | **none named**                                                | Moved to `wontfix` until after go-live (2026-12-01)                                                                                                                                                                                                            |
| `users` table owner                     | P0-IDN-BE-57                                                                                   | F05, F06                                                      | Staff and Customer share one table                                                                                                                                                                                                                             |
| CMS Node 24                             | P0-FND-CMS-NODE                                                                                | every CMS Feature (CI parity)                                 | Phase 0 (2026-12-01)                                                                                                                                                                                                                                           |
| Storefront `/admin` guard removal       | P0-FND-SF-33                                                                                   | every Storefront Feature (dead code)                          | Phase 0 (2026-12-01)                                                                                                                                                                                                                                           |
| CMS UI hardening                        | cms#01/01, 02, 08, 10, 11, 13 (P1); 09 (P2); 12 (P4); 14, 15 (P5)                              | the Feature of the screen                                     | Visible change, so not a foundation by definition. Polish: does not gate Feature Done (decided 2026-12-01)                                                                                                                                                     |
| AWS staging / production                | P3-DEP-BE, P5-DEP-* , P5-OPS-BE                                                                | Release Gates, J6/J8 on staging, load test                    | Not a Feature; tracked by the Release Gates                                                                                                                                                                                                                    |

### Not in any Feature

- **Wishlist (F23):** decided 2026-12-01: not hidden; its API is integrated later. It needs a user story, a Backend Ticket and a Phase before go-live, because after storefront#55 a production build shows it with no Backend.
- **Public stock availability:** the Backend has no availability on a Variant, only `availableQuantity` in a quote line. F04/F08 depend on the open "PDP availability UX" decision in [decisions](../decisions.md#open).

## Phase exit checklist

- [ ] Every Work Item above is done, and the four foundation checklists are checked with evidence.
- [ ] The decisions above are made.
- [ ] No consumer implementation assumes an unpublished OpenAPI contract.
- [ ] Every Phase 1 and Phase 2 Work Item has a Ticket (no `NEW` left in those Phases).

[cms-05-07]: ../../../../apps/cms/docs/supporting/plan/tasks/done/05-three-repo-restructure/issues/07-tier1-contract-needs.md
[cms-01-07]: ../../plan/tasks/todo/70-product-list-reference.md
[cms-01-01]: ../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/01-reconcile-inventory-baseline.md
[cms-01-02]: ../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/02-shared-formatters.md
[cms-06-01]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/01-inventory-baseline.md
[cms-06-02]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/02-naming-boundaries.md
[cms-06-03]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/03-backend-foundation.md
[cms-06-04]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/04-shared-i18n-testing.md
[cms-06-04d]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/04d-styles-pwa.md
[cms-06-05a]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05a-runtime-providers.md
[cms-06-05b]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05b-session.md
[cms-06-05c]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05c-auth-module.md
[cms-06-05d]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05d-layouts-router.md
[cms-08-01]: ../../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/01-contract-pin-latest.md
[cms-08-02]: ../../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/02-no-contract-call-sites.md
[cms-08-03]: ../../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/03-node-24.md
[cms-06-06]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/06-typed-endpoint-proof.md
[cms-06-07]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/07-products-pilot.md
[cms-06-08]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/08-categories-options.md
[cat-04]: ../../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/04-visibility-product-contract.md
[cat-05]: ../../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/05-cms-management.md
[cat-07]: ../../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/07-translation-lifecycle.md
[be-52]: ../../../../apps/backend/docs/supporting/plan/tasks/done/52-after-delivery-rules-design/spec.md
[be-57]: ../../plan/tasks/todo/39-users-table-ownership.md
[sf-33]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/33-remove-admin-route-guard/spec.md
[ws-01]: ../../plan/tasks/done/01-full-stack-e2e-suite/spec.md
[adr-3]: ../../../canonical/adr/0003-full-stack-e2e-in-workspace.md
[sf-54]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/54-api-client-foundation/spec.md
[sf-55]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/55-mock-boundary-real-backend-e2e/spec.md
[be-58]: ../../../../apps/backend/docs/supporting/plan/tasks/done/58-e2e-ci-gate/spec.md
[be-59]: ../../../../apps/backend/docs/supporting/plan/tasks/done/59-cart-e2e/spec.md
[be-60]: ../../../../apps/backend/docs/supporting/plan/tasks/done/60-sale-price-voucher-e2e/spec.md
[be-61]: ../../../../apps/backend/docs/supporting/plan/tasks/done/61-inventory-http-e2e/spec.md
[be-62]: ../../../../apps/backend/docs/supporting/plan/tasks/done/62-identity-e2e-gaps/spec.md
[be-63]: ../../../../apps/backend/docs/supporting/plan/tasks/done/63-checkout-concurrency-e2e/spec.md
[be-63-report]: ../../../../apps/backend/docs/supporting/plan/tasks/done/63-checkout-concurrency-e2e/report.md
[be-64]: ../../../../apps/backend/docs/supporting/plan/tasks/done/64-product-image-presign-e2e/spec.md
[cms-06-09]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/09-accounts-roles.md
[cms-06-10]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/10-vouchers.md
[be-66]: ../../../../apps/backend/docs/supporting/plan/tasks/done/66-cart-session-header-contract/spec.md
[be-67]: ../../../../apps/backend/docs/supporting/plan/tasks/done/67-agents-check-windows/spec.md
[be-68]: ../../../../apps/backend/docs/supporting/plan/tasks/done/68-contract-change-from-dependency/spec.md
[be-75]: ../../../../apps/backend/docs/supporting/plan/tasks/done/75-quote-fingerprint-without-stock/spec.md
[be-78]: ../../../../apps/backend/docs/supporting/plan/tasks/done/78-windows-unit-tests/spec.md
[cms-08-04]: ../../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/04-test-timeouts.md
[cms-08-05]: ../../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/05-local-ui-check-guide.md
[sf-56]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/56-windows-tooling-tests/spec.md
[sf-58]: ../../plan/tasks/todo/99-flaky-backend-client-abort-test.md
[sf-59]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/59-shop-route-structure/spec.md
[sf-60]: ../../plan/tasks/todo/100-catalog-listing-results.md
[sf-61]: ../../plan/tasks/todo/101-mutation-toast-i18n.md
[sf-62]: ../../plan/tasks/todo/102-json-ld-search-target.md
[sf-63]: ../../plan/tasks/todo/103-git-tests-ignore-hook-env.md
[sf-64]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/64-auth-route-group-lib/spec.md
[sf-65]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/65-backend-code-shared-or-module/spec.md
[ws-02]: ../../plan/tasks/done/02-audit-tests/spec.md
[ws-03]: ../../plan/tasks/wontfix/03-shared-sync-automation/spec.md
[ws-04]: ../../plan/tasks/done/04-shared-agent-docs/spec.md
[ws-05]: ../../plan/tasks/done/05-workspace-docs-check/spec.md
[ws-06]: ../../plan/tasks/done/06-doctor/spec.md
[ws-07]: ../../plan/tasks/done/07-docs-normalization/spec.md
[ws-08]: ../../plan/tasks/done/08-docs-canonical-supporting-move/spec.md
[ws-09]: ../../plan/tasks/done/09-prettierignore-shared-skills/spec.md
[ws-10]: ../../plan/tasks/todo/10-business-implementation-vietnamese/spec.md
[ws-11]: ../../plan/tasks/done/11-docs-types-and-ticket-rules/spec.md
[ws-12]: ../../plan/tasks/done/12-one-file-ticket-tooling/spec.md
[ws-13]: ../../plan/tasks/todo/13-workspace-one-file-tickets/spec.md
[ws-14]: ../../plan/tasks/done/14-monorepo-dev-branch.md
[ws-15]: ../../plan/tasks/done/15-monorepo-import-apps.md
[ws-16]: ../../plan/tasks/done/16-monorepo-pnpm-workspace.md
[ws-17]: ../../plan/tasks/done/17-monorepo-nx-api-contract.md
[ws-18]: ../../plan/tasks/todo/18-monorepo-cleanup.md
[ws-19]: ../../plan/tasks/done/19-root-git-tooling.md
[ws-20]: ../../plan/tasks/done/20-remove-contract-version.md
[ws-21]: ../../plan/tasks/done/21-root-skills.md
[ws-22]: ../../plan/tasks/done/22-root-tickets.md
[ws-23]: ../../plan/tasks/todo/23-one-repo-flows.md
[ws-24]: ../../plan/tasks/done/24-move-app-tickets.md
[ws-113]: ../../plan/tasks/done/113-ci-guard-after-92.md
[ws-114]: ../../plan/tasks/todo/114-one-change-classifier.md
[be-85]: ../../../../apps/backend/docs/supporting/plan/tasks/done/85-docs-normalization/spec.md
[be-86]: ../../plan/tasks/todo/54-clock-port.md
[be-87]: ../../plan/tasks/todo/55-checkout-locks-and-closes-cart.md
[be-92]: ../../plan/tasks/todo/60-checkout-drop-payment-import.md
[cms-11-01]: ../../../../apps/cms/docs/supporting/plan/tasks/done/11-docs-normalization/issues/01-adr-format.md
[cms-11-02]: ../../../../apps/cms/docs/supporting/plan/tasks/done/11-docs-normalization/issues/02-canonical-matches-code.md
[cms-11-03]: ../../../../apps/cms/docs/supporting/plan/tasks/done/11-docs-normalization/issues/03-root-files-vietnamese.md
[cms-11-04]: ../../../../apps/cms/docs/supporting/plan/tasks/done/11-docs-normalization/issues/04-tracker-status-and-headers.md
[cms-11-05]: ../../plan/tasks/todo/86-mapper-tests.md
[cms-11-06]: ../../../../apps/cms/docs/supporting/plan/tasks/done/11-docs-normalization/issues/06-close-docs-review-umbrella.md
[ws-85]: ../../plan/tasks/todo/85-docs-normalization.md
[sf-79]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/79-docs-normalization/spec.md
