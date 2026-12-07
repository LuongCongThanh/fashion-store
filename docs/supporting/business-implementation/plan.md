# Kế hoạch theo Phase và repo

> Sinh bởi `node scripts/audit.mjs` ngày 2026-12-07: không sửa tay. Sửa bảng Work breakdown trong `phases/` (cột Feature) hoặc `features.md`, rồi chạy lại. Trạng thái lấy từ file Ticket của từng repo tại lúc sinh. Thứ tự và các đợt: [Execution plan](roadmap.md#execution-plan).

**Toàn MVP:** 76/197 việc xong (39%) · 3 đang làm · 34 bị chặn · 27 chưa có Ticket.

| Phase | Tiến độ | Xong | Đang làm | Todo | Bị chặn | Chưa có Ticket | Carry-over còn mở | Exit gate |
|---|---|---|---|---|---|---|---|---|
| [0](#phase-0) Foundation and decisions | `███████░░░` 74% | 70 | 1 | 14 | 3 | 7 | 2 | 0/4 |
| [1](#phase-1) Catalog Features | `░░░░░░░░░░` 0% | 0 | 1 | 8 | 2 | 0 | 7 | 0/6 |
| [2](#phase-2) Catalog to COD across repositories | `░░░░░░░░░░` 4% | 2 | 0 | 27 | 21 | 2 | 2 | 0/5 |
| [3](#phase-3) Online payment and GHN | `█░░░░░░░░░` 7% | 1 | 1 | 3 | 3 | 6 | 4 | 0/7 |
| [4](#phase-4) After-sales, notifications and compliance | `██░░░░░░░░` 18% | 3 | 0 | 3 | 4 | 7 | 6 | 0/6 |
| [5](#phase-5) Production readiness and go-live | `░░░░░░░░░░` 0% | 0 | 0 | 2 | 1 | 5 | 2 | 0/6 |

| Repo | P0 | P1 | P2 | P3 | P4 | P5 | Tổng |
|---|---|---|---|---|---|---|---|
| Backend | 15/21 | 0/3 | 0/26 | 0/6 | 0/4 | 0/2 | 15/62 (24%) |
| CMS | 30/34 | 0/6 | 2/13 | 0/2 | 3/9 | 0/3 | 35/67 (52%) |
| Storefront | 8/16 | 0/1 | 0/7 | 1/4 | 0/3 | 0/2 | 9/33 (27%) |
| Workspace | 17/24 | 0/1 | 0/6 | 0/2 | 0/1 | 0/1 | 17/35 (49%) |


## Phase 0

[Phase 0 — Foundation and decisions](phases/phase-0.md): 70/95 xong · 1 đang làm · 3 bị chặn · 7 chưa có Ticket · exit gate 0/4.

### Contract

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | Publish the Contract Version that carries cart, checkout, inventory and Customer profile | contract trên dev | ✅ done (mọi app dùng contract trên dev) |
| Backend | Declare the `X-Cart-Session` header in the API Contract (next patch, released by CI) (cho F08) | [be-demo#66](../../../apps/backend/docs/supporting/plan/tasks/done/66-cart-session-header-contract/spec.md) | ✅ done |
| Backend | CI fails when a dependency update changes `openapi.json`, so a Contract Version changes only on purpose | [be-demo#68](../../../apps/backend/docs/supporting/plan/tasks/done/68-contract-change-from-dependency/spec.md) | ✅ done |
| CMS | Pin the latest Contract Version, run `gen:api`, fix what breaks | [cms#08/01](../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/01-contract-pin-latest.md) | ✅ done |

### Foundation

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | The existing `e2e-test` CI job gets Redis, becomes a required check, and reports contract operations no e2e exercises; shared e2e fixtures | [be-demo#58](../../../apps/backend/docs/supporting/plan/tasks/done/58-e2e-ci-gate/spec.md) | ✅ done |
| Backend | e2e: cart (Guest cookie, Customer, merge, limits, availability) (cho F08) | [be-demo#59](../../../apps/backend/docs/supporting/plan/tasks/done/59-cart-e2e/spec.md) | ✅ done |
| Backend | e2e: Sale Price and Voucher admin (cho F03, F07) | [be-demo#60](../../../apps/backend/docs/supporting/plan/tasks/done/60-sale-price-voucher-e2e/spec.md) | ✅ done |
| Backend | e2e: inventory adjust, count, confirm over HTTP | [be-demo#61](../../../apps/backend/docs/supporting/plan/tasks/done/61-inventory-http-e2e/spec.md) | ✅ done |
| Backend | e2e: Google login, `/me`, addresses, roles and role assignment (cho F05, F06) | [be-demo#62](../../../apps/backend/docs/supporting/plan/tasks/done/62-identity-e2e-gaps/spec.md) | ✅ done |
| Backend | e2e: checkout concurrency (last unit, concurrent double submit, changed price/stock) | [be-demo#63](../../../apps/backend/docs/supporting/plan/tasks/done/63-checkout-concurrency-e2e/spec.md) | ✅ done |
| Backend | e2e: Product image presign → attach → primary → delete (cho F02) | [be-demo#64](../../../apps/backend/docs/supporting/plan/tasks/done/64-product-image-presign-e2e/spec.md) | ✅ done |
| Backend | Decide and enforce the owner of the `users` table (cho F05) | [be-demo#57](../../../apps/backend/docs/supporting/plan/tasks/todo/57-users-table-ownership/spec.md) | ⚪ todo |
| Backend | `agents:check` and its pre-commit hook pass on a Windows checkout without symlinks; Windows CI job | [be-demo#67](../../../apps/backend/docs/supporting/plan/tasks/done/67-agents-check-windows/spec.md) | ✅ done |
| Backend | `npm test` passes on Windows (oxlint spawn, hook path), so pushes from Windows need no `--no-verify` | [be-demo#78](../../../apps/backend/docs/supporting/plan/tasks/done/78-windows-unit-tests/spec.md) | ✅ done |
| Backend | Migrate Tickets to one file each and delete the archive (ADR 0008) | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| Backend | ADRs in the shared format with implementation status; canonical docs that contradict the code fixed or marked not implemented | [be-demo#85](../../../apps/backend/docs/supporting/plan/tasks/done/85-docs-normalization/spec.md) | ✅ done |
| Backend | `Clock` port for time-based rules (ADR 0016) | [be-demo#86](../../../apps/backend/docs/supporting/plan/tasks/todo/86-clock-port/spec.md) | ⚪ todo |
| Backend | CI runs only the checks a PR's change group needs (`git-policy.mjs group`), via a changes job and per-job `if`, so required checks still report; scripts the build or tests call count as code | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| CMS | Restructure: inventory and baseline | [cms#06/01](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/01-inventory-baseline.md) | ✅ done |
| CMS | Restructure: naming and boundaries | [cms#06/02](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/02-naming-boundaries.md) | ✅ done |
| CMS | Restructure: Backend HTTP foundation | [cms#06/03](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/03-backend-foundation.md) | ✅ done |
| CMS | Restructure: shared, i18n, testing | [cms#06/04](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/04-shared-i18n-testing.md) | ✅ done (superseded) |
| CMS | Restructure: styles and PWA | [cms#06/04d](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/04d-styles-pwa.md) | ✅ done |
| CMS | Restructure: runtime, providers, QueryClient factory | [cms#06/05a](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05a-runtime-providers.md) | ✅ done |
| CMS | Restructure: session into `integrations/backend/session` | [cms#06/05b](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05b-session.md) | ✅ done |
| CMS | Restructure: auth module and its public entry, every consumer moved | [cms#06/05c](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05c-auth-module.md) | ✅ done |
| CMS | Restructure: layouts and router | [cms#06/05d](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05d-layouts-router.md) | ✅ done |
| CMS | Typed endpoint proof; every auth/session call typed | [cms#06/06](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/06-typed-endpoint-proof.md) | ✅ done |
| CMS | Mark the 10 no-contract call-sites `blocked-no-contract`, keep them hidden, refresh the API checklist paths | [cms#08/02](../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/02-no-contract-call-sites.md) | ✅ done |
| CMS | Upgrade the CMS to Node 24 like the Backend and Storefront | [cms#08/03](../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/03-node-24.md) | ✅ done |
| CMS | UI hardening: reconcile the inventory baseline | [cms#01/01](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/01-reconcile-inventory-baseline.md) | ✅ done |
| CMS | UI hardening: shared formatters | [cms#01/02](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/02-shared-formatters.md) | ✅ done |
| CMS | Stabilise slow tests that hit the 5 s timeout (`eslint.config.spec.ts`, `ProductListView.spec.ts`) | [cms#08/04](../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/04-test-timeouts.md) | ✅ done |
| CMS | Guide to run the CMS locally and check the UI with a real login; Playwright MCP output in the repo | [cms#08/05](../../../apps/cms/docs/supporting/plan/tasks/done/08-phase-0-foundation/issues/05-local-ui-check-guide.md) | ✅ done |
| CMS | Turn efforts and issues into one-file Tickets with frontmatter status; delete the archive (ADR 0008) | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| CMS | ADRs in the shared format | [cms#11/01](../../../apps/cms/docs/supporting/plan/tasks/todo/11-docs-normalization/issues/01-adr-format.md) | ✅ done |
| CMS | Canonical docs match the code | [cms#11/02](../../../apps/cms/docs/supporting/plan/tasks/todo/11-docs-normalization/issues/02-canonical-matches-code.md) | ✅ done |
| CMS | Root files in Vietnamese; hooks described as they run | [cms#11/03](../../../apps/cms/docs/supporting/plan/tasks/todo/11-docs-normalization/issues/03-root-files-vietnamese.md) | ✅ done |
| CMS | Ticket status and index headers | [cms#11/04](../../../apps/cms/docs/supporting/plan/tasks/todo/11-docs-normalization/issues/04-tracker-status-and-headers.md) | ✅ done |
| CMS | Tests for the 7 mappers without a spec (ADR 0005) | [cms#11/05](../../../apps/cms/docs/supporting/plan/tasks/todo/11-docs-normalization/issues/05-mapper-tests.md) | ⚪ todo (needs-triage) |
| CMS | Decide the open umbrella issue of cms#10 | [cms#11/06](../../../apps/cms/docs/supporting/plan/tasks/todo/11-docs-normalization/issues/06-close-docs-review-umbrella.md) | ✅ done |
| CMS | Same as P0-FND-BE-CIGROUP for the CMS CI | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| Storefront | Pin the latest Contract Version; one `/api/v1` client: auth header, one refresh on 401, cookie, per-request SSR session | [storefront#54](../../../apps/storefront/docs/supporting/plan/tasks/done/54-api-client-foundation/spec.md) | ✅ done |
| Storefront | No MSW in a production build; Playwright project on a real Backend | [storefront#55](../../../apps/storefront/docs/supporting/plan/tasks/done/55-mock-boundary-real-backend-e2e/spec.md) | ✅ done |
| Storefront | Remove the `/admin` guard from the proxy | [storefront#33](../../../apps/storefront/docs/supporting/plan/tasks/done/33-remove-admin-route-guard/spec.md) | ✅ done |
| Storefront | Tooling tests pass on Windows; Windows CI job | [storefront#56](../../../apps/storefront/docs/supporting/plan/tasks/done/56-windows-tooling-tests/spec.md) | ✅ done |
| Storefront | Backend client timeout/abort test no longer hangs under load | [storefront#58](../../../apps/storefront/docs/supporting/plan/tasks/todo/58-flaky-backend-client-abort-test/spec.md) | ⚪ todo |
| Storefront | Screen code of every shop route in its route `_lib`, feature folders only where a category has two or more, one protected layout; before 50–53 | [storefront#59](../../../apps/storefront/docs/supporting/plan/tasks/done/59-shop-route-structure/spec.md) | ✅ done |
| Storefront | One catalog listing results module for `/products` and `/categories/[slug]`; category page translated | [storefront#60](../../../apps/storefront/docs/supporting/plan/tasks/todo/60-catalog-listing-results/spec.md) | ⚪ todo |
| Storefront | Mutation toasts and reservation errors through next-intl | [storefront#61](../../../apps/storefront/docs/supporting/plan/tasks/todo/61-mutation-toast-i18n/spec.md) | ⚪ todo |
| Storefront | Site search JSON-LD points at `/search` | [storefront#62](../../../apps/storefront/docs/supporting/plan/tasks/todo/62-json-ld-search-target/spec.md) | ⚪ todo |
| Storefront | Git tests strip the `GIT_*` variables a hook sets, so a push from a worktree neither fails nor writes into the real repository | [storefront#63](../../../apps/storefront/docs/supporting/plan/tasks/todo/63-git-tests-ignore-hook-env/spec.md) | ⚪ todo |
| Storefront | Screen code of the `(auth)` routes in one group-level `(auth)/_lib`; `src/modules/auth` keeps the session, store and service; before 50 | [storefront#64](../../../apps/storefront/docs/supporting/plan/tasks/done/64-auth-route-group-lib/spec.md) | ✅ done |
| Storefront | Backend code placed by who uses it (ADR 0004): `src/shared/api/` for what several routes use, route `_lib` for one route, MSW in `src/testing/msw/`; no `src/integrations` or `src/layouts`; before 50–53 | [storefront#65](../../../apps/storefront/docs/supporting/plan/tasks/done/65-backend-code-shared-or-module/spec.md) | ✅ done |
| Storefront | `agent-run` writes into the sections of the Ticket file instead of `plan.md`/`report.md`/`metric.md` (ADR 0008) | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| Storefront | Migrate Tickets to one file each (ADR 0008) | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| Storefront | ADRs in the shared format; root files and canonical docs no longer point at removed folders | [storefront#79](../../../apps/storefront/docs/supporting/plan/tasks/done/79-docs-normalization/spec.md) | ✅ done (chờ — (khuôn ADR ở workspace#07 (?), merge theo thứ tự nào cũng được) (?)) |
| Storefront | Same as P0-FND-BE-CIGROUP for the Storefront CI (tooling group runs `lint:tooling`, `test:tooling`, scripts typecheck) | chưa có, viết trước Phase 0 | 🔴 chưa có Ticket |
| Workspace | Tests for `scripts/audit.mjs`, on Linux and Windows | [workspace#02](../plan/tasks/done/02-audit-tests/spec.md) | ✅ done |
| Workspace | Open sync PRs when `shared/` changes; one source for required checks; alert on red scheduled runs | [workspace#03](../plan/tasks/todo/03-shared-sync-automation/spec.md) | ⚪ todo (ready-for-agent) |
| Workspace | `sync.sh` lists the shared skill folders in every repository's `.prettierignore` (Storefront ADR 0002) | [workspace#09](../plan/tasks/done/09-prettierignore-shared-skills/spec.md) | ✅ done |
| Workspace | Shared Ticket conventions, PR draft and stacked-PR rules, CI job table | [workspace#04](../plan/tasks/done/04-shared-agent-docs/spec.md) | ✅ done |
| Workspace | Local `docs:check` for the workspace | [workspace#05](../plan/tasks/done/05-workspace-docs-check/spec.md) | ✅ done |
| Workspace | `scripts/doctor` checks the developer machine | [workspace#06](../plan/tasks/done/06-doctor/spec.md) | ✅ done |
| Workspace | Shared ADR format (frontmatter `status`, `date`, `implementation`); workspace docs match the repo; private data out of public docs | [workspace#07](../plan/tasks/done/07-docs-normalization/spec.md) | ✅ done |
| Workspace | Move the workspace `docs/` to `canonical/` and `supporting/` (ADR 0007) | [workspace#08](../plan/tasks/done/08-docs-canonical-supporting-move/spec.md) | ✅ done |
| Workspace | Translate `docs/supporting/business-implementation/` to Vietnamese (ADR 0007 language rule) | [workspace#10](../plan/tasks/todo/10-business-implementation-vietnamese/spec.md) | ⚪ todo |
| Workspace | Shared docs rules per ADR 0008: six document types, one-file Tickets, no archive in the tree | [workspace#11](../plan/tasks/done/11-docs-types-and-ticket-rules/spec.md) | ✅ done |
| Workspace | `audit.mjs` reads one-file Tickets; script to migrate Tickets and archives (ADR 0008) | [workspace#12](../plan/tasks/done/12-one-file-ticket-tooling/spec.md) | ✅ done |
| Workspace | Workspace Tickets to one file; Phase links updated; folder Tickets dropped from `audit.mjs` (ADR 0008) | [workspace#13](../plan/tasks/todo/13-workspace-one-file-tickets/spec.md) | ⚪ todo |
| Workspace | Workspace gets `dev` as default branch; hanging branches resolved; CMS #179 closed (ADR 0009 step 0) | [workspace#14](../plan/tasks/done/14-monorepo-dev-branch.md) | ✅ done |
| Workspace | Backend, CMS and Storefront histories imported into `apps/*`; CI green per app (ADR 0009 step 1) | [workspace#15](../plan/tasks/done/15-monorepo-import-apps.md) | ✅ done |
| Workspace | One pnpm workspace and lockfile; Backend and CMS off npm (ADR 0009 step 2) | [workspace#16](../plan/tasks/done/16-monorepo-pnpm-workspace.md) | ✅ done |
| Workspace | Nx, shared `packages/api-contract`, `nx affected` CI, `e2e` as an Nx project (ADR 0009 step 3) | [workspace#17](../plan/tasks/done/17-monorepo-nx-api-contract.md) | ✅ done |
| Workspace | Remove sync, mani, Contract Version tooling; flows rewritten for one repo; old repos archived (ADR 0009 step 4) | [workspace#18](../plan/tasks/todo/18-monorepo-cleanup.md) | 🟠 blocked (chờ 23-one-repo-flows) |
| Workspace | Shared Git tooling (policy, PR checks, Dependabot) at the root; sync removed (ADR 0009 step 4) | [workspace#19](../plan/tasks/done/19-root-git-tooling.md) | ✅ done |
| Workspace | Contract Version workflows and scripts removed; leftover app `.github` files merged into the root (ADR 0009 step 4) | [workspace#20](../plan/tasks/done/20-remove-contract-version.md) | ✅ done |
| Workspace | Shared skills installed once at the root; app agent tooling works in the monorepo (ADR 0009 step 4) | [workspace#21](../plan/tasks/done/21-root-skills.md) | ✅ done |
| Workspace | Every tool reads workspace Tickets by their `apps`, with one status set (ADR 0009 step 4) | [workspace#22](../plan/tasks/todo/22-root-tickets.md) | 🔵 doing (in-progress) |
| Workspace | Open app Tickets moved to the root with new numbers (ADR 0009 step 4) | [workspace#24](../plan/tasks/todo/24-move-app-tickets.md) | 🟠 blocked (chờ 22-root-tickets) |
| Workspace | Agent flows, AGENTS.md, GLOSSARY and ADR notes rewritten for one repo; `shared/` removed (ADR 0009 step 4) | [workspace#23](../plan/tasks/todo/23-one-repo-flows.md) | 🟠 blocked (chờ 22-root-tickets, 24-move-app-tickets) |

### Checkout

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | The quote fingerprint leaves stock out, so one order does not make every other open quote stale (found by be-demo#63) (cho F09) | [be-demo#75](../../../apps/backend/docs/supporting/plan/tasks/done/75-quote-fingerprint-without-stock/spec.md) | ✅ done |
| Backend | Checkout locks the cart and sets `CHECKED_OUT` after the order (ADR 0009; found by be-demo#85) (cho F09) | [be-demo#87](../../../apps/backend/docs/supporting/plan/tasks/todo/87-checkout-locks-and-closes-cart/spec.md) | ⚪ todo |
| Backend | Drop the unused `PaymentModule` import from `CheckoutModule` (found by be-demo#85; `wontfix` if be-demo#29 part 02 starts first) (cho F09) | [be-demo#92](../../../apps/backend/docs/supporting/plan/tasks/todo/92-checkout-drop-payment-import/spec.md) | ⚪ todo |

### Returns

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | Design the after-delivery rules that be-demo#33 and #34 depend on (cho F16) | [be-demo#52](../../../apps/backend/docs/supporting/plan/tasks/done/52-after-delivery-rules-design/spec.md) | ✅ done |

### Catalog

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | Restructure: Products pilot (cho F02, F03) | [cms#06/07](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/07-products-pilot.md) | ✅ done |
| CMS | Restructure: Categories and options (cho F01) | [cms#06/08](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/08-categories-options.md) | ✅ done |
| CMS | Decide the Category visibility and product filter contract (resolved 2026-11-19) | [category-e2e/04](../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/04-visibility-product-contract.md) | ✅ done (resolved) |
| CMS | Decide Category management and ordering (resolved 2026-11-19) | [category-e2e/05](../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/05-cms-management.md) | ✅ done (resolved) |
| CMS | Decide the Category auto-translation lifecycle (resolved 2026-11-19) | [category-e2e/07](../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/07-translation-lifecycle.md) | ✅ done (resolved) |
| CMS | Approve the Product list reference design | [cms#01/07](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md) | ⚪ todo (ready-for-human) |

### Identity

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | Restructure: accounts and roles (API already in v0.7.1) (cho F05) | [cms#06/09](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/09-accounts-roles.md) | ✅ done |

### Voucher

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | Restructure: Vouchers (API already in v0.7.1) (cho F07) | [cms#06/10](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/10-vouchers.md) | ✅ done |

### Orders

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | List what the CMS needs from the Tier 1 API contract | [cms#05/07](../../../apps/cms/docs/supporting/plan/tasks/done/05-three-repo-restructure/issues/07-tier1-contract-needs.md) | ✅ done (resolved) |

### E2E

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Workspace | Build the `e2e/` suite: runner, start-up script, reset, seed, artifacts, nightly ([ADR 0003][adr-3]) | [workspace#01](../plan/tasks/done/01-full-stack-e2e-suite/spec.md) | ✅ done |

## Phase 1

[Phase 1 — Catalog Features](phases/phase-1.md): 0/11 xong · 1 đang làm · 2 bị chặn · 0 chưa có Ticket · exit gate 0/6.

### F01 Staff manages the Category tree, images and translations

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| CMS | 0 | Restructure: Categories and options | [cms#06/08](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/08-categories-options.md) | ✅ done |
| CMS | 1 | Accept the CMS catalog workflow on the real API, every call-site typed | [cms#07/01](../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/01-catalog-acceptance.md) | ⚪ todo (needs-triage) |
| CMS | 1 | Category handoff acceptance across the three repositories | [category-e2e/06](../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/06-handoff-acceptance.md) | ⚪ todo (open) |
| Backend | 2 | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [be-demo#89](../../../apps/backend/docs/supporting/plan/tasks/todo/89-back-office-audit-logs/spec.md) | ⚪ todo |

### F02 Staff authors a Product: Variants, sizes/colours, images, `draft` → `active` → `archived`

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | e2e: Product image presign → attach → primary → delete | [be-demo#64](../../../apps/backend/docs/supporting/plan/tasks/done/64-product-image-presign-e2e/spec.md) | ✅ done |
| CMS | 0 | Restructure: Products pilot | [cms#06/07](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/07-products-pilot.md) | ✅ done |
| Backend | 1 | Each colour keeps its own primary image: drop the old one-primary-per-Product index (found by be-demo#64) | [be-demo#76](../../../apps/backend/docs/supporting/plan/tasks/todo/76-drop-one-primary-per-product-index/spec.md) | ⚪ todo |
| CMS | 1 | Accept the CMS catalog workflow on the real API, every call-site typed | [cms#07/01](../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/01-catalog-acceptance.md) | ⚪ todo (needs-triage) |
| Backend | 2 | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [be-demo#89](../../../apps/backend/docs/supporting/plan/tasks/todo/89-back-office-audit-logs/spec.md) | ⚪ todo |

### F03 Staff schedules Sale Prices

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | e2e: Sale Price and Voucher admin | [be-demo#60](../../../apps/backend/docs/supporting/plan/tasks/done/60-sale-price-voucher-e2e/spec.md) | ✅ done |
| CMS | 0 | Restructure: Products pilot | [cms#06/07](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/07-products-pilot.md) | ✅ done |
| Backend | 1 | Lock Variants in id order when editing Sale Prices (deadlock) | [be-demo#55](../../../apps/backend/docs/supporting/plan/tasks/todo/55-ordered-variant-locks/spec.md) | ⚪ todo |
| Storefront | 1 | Accept the SSR catalog routes (storefront#45–48) against the catalog workflow | [storefront#49](../../../apps/storefront/docs/supporting/plan/tasks/todo/49-catalog-real-api-acceptance/spec.md) | ⚪ todo |
| Backend | 2 | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [be-demo#89](../../../apps/backend/docs/supporting/plan/tasks/todo/89-back-office-audit-logs/spec.md) | ⚪ todo |

### F04 Shopper browses Home, Category, search and PDP

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Storefront | 1 | Accept the SSR catalog routes (storefront#45–48) against the catalog workflow | [storefront#49](../../../apps/storefront/docs/supporting/plan/tasks/todo/49-catalog-real-api-acceptance/spec.md) | ⚪ todo |
| Workspace | 1 | J0: browse catalog → PDP → pick colour and size | J0 | 🔵 doing (Chạy được một phần (thiếu nhãn hết hàng)) |

### Khác: Inventory

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | Record stock movements when an order takes stock (cho F09) | [be-demo#51](../../../apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md) | ⚪ todo |

### Khác: Foundation

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | UI hardening: quality gates (screenshot, axe, budget) | [cms#01/13](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/13-quality-gates.md) | 🟠 blocked (chờ 07, 09, 12) |

### Khác: Catalog

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | UI hardening: roll the List archetype out | [cms#01/08](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/08-list-rollout.md) | 🟠 blocked (chờ 07) |
| CMS | UI hardening: Product editor reference | [cms#01/10](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/10-product-editor-reference.md) | ⚪ todo (ready-for-agent) |
| CMS | UI hardening: Category tree and size × colour matrix | [cms#01/11](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/11-tree-matrix.md) | ⚪ todo (ready-for-agent) |

## Phase 2

[Phase 2 — Catalog to COD across repositories](phases/phase-2.md): 2/52 xong · 0 đang làm · 21 bị chặn · 2 chưa có Ticket · exit gate 0/5.

### F05 Staff logs in, keeps the session, invites and manages shop manager accounts, locks Customers

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | e2e: Google login, `/me`, addresses, roles and role assignment | [be-demo#62](../../../apps/backend/docs/supporting/plan/tasks/done/62-identity-e2e-gaps/spec.md) | ✅ done |
| Backend | 0 | Decide and enforce the owner of the `users` table | [be-demo#57](../../../apps/backend/docs/supporting/plan/tasks/todo/57-users-table-ownership/spec.md) | ⚪ todo |
| CMS | 0 | Restructure: accounts and roles (API already in v0.7.1) | [cms#06/09](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/09-accounts-roles.md) | ✅ done |
| Backend | 2 | Two fixed Roles: Permissions follow the account type; drop the custom role routes and tables (Breaking Change) | [be-demo#94](../../../apps/backend/docs/supporting/plan/tasks/todo/94-two-fixed-roles.md) | ⚪ todo |
| Backend | 2 | Drop login lockout and its columns | [be-demo#95](../../../apps/backend/docs/supporting/plan/tasks/todo/95-drop-login-lockout.md) | ⚪ todo |
| Backend | 2 | Activation link, one `set-password` endpoint, sign-up consent, no email enumeration (Breaking Change) | [be-demo#96](../../../apps/backend/docs/supporting/plan/tasks/todo/96-link-activation-and-set-password.md) | ⚪ todo |
| Backend | 2 | Invite Staff by email; resend, change email, disable and enable (Breaking Change) | [be-demo#97](../../../apps/backend/docs/supporting/plan/tasks/todo/97-staff-invitations.md) | ⚪ todo |
| Backend | 2 | `X-Client-Surface` header on login and Google login (Breaking Change) | [be-demo#99](../../../apps/backend/docs/supporting/plan/tasks/todo/99-client-surface-header.md) | ⚪ todo |
| Backend | 2 | `/me` for every account type and `PUT /me/password` (Breaking Change) | [be-demo#100](../../../apps/backend/docs/supporting/plan/tasks/todo/100-me-for-every-account.md) | ⚪ todo |
| Backend | 2 | Back office views Customers and locks or unlocks them with a reason | [be-demo#101](../../../apps/backend/docs/supporting/plan/tasks/todo/101-back-office-customers.md) | ⚪ todo |
| CMS | 2 | Remove the Role screens; show the two fixed Roles | [cms#12](../../../apps/cms/docs/supporting/plan/tasks/todo/12-remove-role-screens.md) | 🟠 blocked (chờ be-demo#94) |
| CMS | 2 | One `set-password` page for an Invitation and a reset link | [cms#13](../../../apps/cms/docs/supporting/plan/tasks/todo/13-set-password-page.md) | 🟠 blocked (chờ be-demo#96, be-demo#97) |
| CMS | 2 | Invite Staff by email; Invitation status, resend, change email | [cms#14](../../../apps/cms/docs/supporting/plan/tasks/todo/14-staff-invitations.md) | 🟠 blocked (chờ be-demo#97) |
| CMS | 2 | `X-Client-Surface: backoffice`, `/me`, profile and change password | [cms#15](../../../apps/cms/docs/supporting/plan/tasks/todo/15-login-surface-and-profile.md) | 🟠 blocked (chờ be-demo#99, be-demo#100) |
| CMS | 2 | Customers list and detail on the real API; lock and unlock with a reason | [cms#16](../../../apps/cms/docs/supporting/plan/tasks/todo/16-customers-view-and-lock.md) | 🟠 blocked (chờ be-demo#101) |
| CMS | 2 | Accept login, session, Invitations and the two fixed Roles on the real API (after cms#12–15) | [cms#07/02](../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/02-identity-session.md) | 🟠 blocked (chờ cms#12, cms#13, cms#14, cms#15, be-demo#94, be-demo#96, be-demo#97, be-demo#99, be-demo#100) |
| Workspace | 2 | J7: Buyer B opens A's order; Staff calls an Admin action | J7 | ⚪ todo (Chưa build) |

### F06 Customer registers by activation link, logs in (incl. Google), refreshes, logs out, edits profile, password and addresses

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | e2e: Google login, `/me`, addresses, roles and role assignment | [be-demo#62](../../../apps/backend/docs/supporting/plan/tasks/done/62-identity-e2e-gaps/spec.md) | ✅ done |
| Backend | 2 | A `/me` `addressId` that is not a UUID is 404 or 400, not 500 (found by be-demo#62) | [be-demo#74](../../../apps/backend/docs/supporting/plan/tasks/todo/74-me-address-id-uuid/spec.md) | ⚪ todo |
| Backend | 2 | Drop login lockout and its columns | [be-demo#95](../../../apps/backend/docs/supporting/plan/tasks/todo/95-drop-login-lockout.md) | ⚪ todo |
| Backend | 2 | Activation link, one `set-password` endpoint, sign-up consent, no email enumeration (Breaking Change) | [be-demo#96](../../../apps/backend/docs/supporting/plan/tasks/todo/96-link-activation-and-set-password.md) | ⚪ todo |
| Backend | 2 | Google login asks for consent and activates a pending Customer (Breaking Change) | [be-demo#98](../../../apps/backend/docs/supporting/plan/tasks/todo/98-google-login-links-pending-account.md) | ⚪ todo |
| Backend | 2 | `X-Client-Surface` header on login and Google login (Breaking Change) | [be-demo#99](../../../apps/backend/docs/supporting/plan/tasks/todo/99-client-surface-header.md) | ⚪ todo |
| Backend | 2 | `/me` for every account type and `PUT /me/password` (Breaking Change) | [be-demo#100](../../../apps/backend/docs/supporting/plan/tasks/todo/100-me-for-every-account.md) | ⚪ todo |
| Storefront | 2 | Session, Google login with consent and `/me` on the real API (Customer, refresh, logout) | [storefront#50](../../../apps/storefront/docs/supporting/plan/tasks/todo/50-auth-session-real-api/spec.md) | 🟠 blocked (chờ be-demo#98, be-demo#99, be-demo#100) |
| Storefront | 2 | Sign-up by activation link, one `set-password` page, forgot password on the real API | [storefront#81](../../../apps/storefront/docs/supporting/plan/tasks/todo/81-register-activation-link.md) | 🟠 blocked (chờ be-demo#96) |
| Storefront | 2 | Change password from the account page | [storefront#82](../../../apps/storefront/docs/supporting/plan/tasks/todo/82-change-password.md) | 🟠 blocked (chờ be-demo#100) |

### F07 Staff manages Vouchers

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | e2e: Sale Price and Voucher admin | [be-demo#60](../../../apps/backend/docs/supporting/plan/tasks/done/60-sale-price-voucher-e2e/spec.md) | ✅ done |
| CMS | 0 | Restructure: Vouchers (API already in v0.7.1) | [cms#06/10](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/10-vouchers.md) | ✅ done |
| Backend | 2 | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [be-demo#89](../../../apps/backend/docs/supporting/plan/tasks/todo/89-back-office-audit-logs/spec.md) | ⚪ todo |
| CMS | 2 | Accept Voucher management on the real API, every call-site typed | [cms#07/05](../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/05-voucher-acceptance.md) | 🟠 blocked (chờ 02) |

### F08 Shopper keeps a cart: Guest cookie, merge on login, availability

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | e2e: cart (Guest cookie, Customer, merge, limits, availability) | [be-demo#59](../../../apps/backend/docs/supporting/plan/tasks/done/59-cart-e2e/spec.md) | ✅ done |
| Backend | 0 | Declare the `X-Cart-Session` header in the API Contract (next patch, released by CI) | [be-demo#66](../../../apps/backend/docs/supporting/plan/tasks/done/66-cart-session-header-contract/spec.md) | ✅ done |
| Backend | 2 | Reading a guest cart extends it by 30 days (found by be-demo#59) | [be-demo#69](../../../apps/backend/docs/supporting/plan/tasks/todo/69-guest-cart-read-extends-ttl/spec.md) | ⚪ todo |
| Backend | 2 | The cart refuses a Variant whose Product is not `ACTIVE` (found by be-demo#59) | [be-demo#70](../../../apps/backend/docs/supporting/plan/tasks/todo/70-cart-rejects-inactive-product/spec.md) | ⚪ todo |
| Backend | 2 | An expired guest cart session gives a new empty cart, not 409 (found by be-demo#59) | [be-demo#71](../../../apps/backend/docs/supporting/plan/tasks/todo/71-expired-guest-cart-session/spec.md) | ⚪ todo |
| Backend | 2 | A cart `itemId` that is not a UUID is 404 or 400, not 500 (found by be-demo#59) | [be-demo#72](../../../apps/backend/docs/supporting/plan/tasks/todo/72-cart-item-id-uuid/spec.md) | ⚪ todo |
| Backend | 2 | Store a hash of the guest cart `sessionId`, not the raw value (found by be-demo#85) | [be-demo#90](../../../apps/backend/docs/supporting/plan/tasks/todo/90-hash-guest-cart-session/spec.md) | ⚪ todo |
| Storefront | 2 | Server cart, Guest cookie, login merge, Add to Cart by Backend availability | [storefront#51](../../../apps/storefront/docs/supporting/plan/tasks/todo/51-server-cart/spec.md) | ⚪ todo |
| Workspace | 2 | J4: Guest cart merges on login | J4 | ⚪ todo (Chờ Storefront nối API) |

### F09 Shopper gets a quote with a Voucher and places a COD order

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | The quote fingerprint leaves stock out, so one order does not make every other open quote stale (found by be-demo#63) | [be-demo#75](../../../apps/backend/docs/supporting/plan/tasks/done/75-quote-fingerprint-without-stock/spec.md) | ✅ done |
| Backend | 0 | Checkout locks the cart and sets `CHECKED_OUT` after the order (ADR 0009; found by be-demo#85) | [be-demo#87](../../../apps/backend/docs/supporting/plan/tasks/todo/87-checkout-locks-and-closes-cart/spec.md) | ⚪ todo |
| Backend | 0 | Drop the unused `PaymentModule` import from `CheckoutModule` (found by be-demo#85; `wontfix` if be-demo#29 part 02 starts first) | [be-demo#92](../../../apps/backend/docs/supporting/plan/tasks/todo/92-checkout-drop-payment-import/spec.md) | ⚪ todo |
| Backend | 1 | Record stock movements when an order takes stock | [be-demo#51](../../../apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md) | ⚪ todo |
| Backend | 2 | A duplicate order number is generated again instead of failing the order (found by be-demo#85) | [be-demo#91](../../../apps/backend/docs/supporting/plan/tasks/todo/91-retry-order-number-conflict/spec.md) | ⚪ todo |
| Storefront | 2 | Quote, Voucher, consent/invoice data and idempotent COD placement | [storefront#52](../../../apps/storefront/docs/supporting/plan/tasks/todo/52-cod-checkout-real-api/spec.md) | ⚪ todo |
| Workspace | 2 | J1: Guest cart → quote → COD (double submit) | J1 | ⚪ todo (Chờ Storefront nối API) |
| Workspace | 2 | J2: price or stock changes between quote and order | J2 | ⚪ todo (Chờ Storefront nối API) |
| Workspace | 2 | J3: order with a percentage Voucher | J3 | ⚪ todo (Chờ Storefront nối API) |

### F10 Staff sees stock, adjusts, counts and reads the movement history

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 2 | Inventory `variantId`/`countId` that is not a UUID is 404 or 400, not 500 (found by be-demo#61) | [be-demo#73](../../../apps/backend/docs/supporting/plan/tasks/todo/73-inventory-id-uuid/spec.md) | ⚪ todo |
| Backend | 2 | Inventory list per Variant with filters, and the movement history API that cms#05/07 asks for (be-demo#51 only records movements) | [be-demo#65](../../../apps/backend/docs/supporting/plan/tasks/todo/65-inventory-list-movement-history/spec.md) | 🟠 blocked (chờ 51-order-stock-movements) |
| CMS | 2 | Restructure: Inventory | [cms#06/12](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/12-inventory.md) | ✅ done |
| CMS | 2 | Inventory list/filter, available quantity, adjustments and history on the real API | [cms#07/04](../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/04-inventory.md) | 🟠 blocked (chờ 02, be-demo#65) |

### F11 Buyer sees own orders; Guest looks an order up

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 2 | Guest order lookup, Customer order history/detail and ownership | [be-demo#30](../../../apps/backend/docs/supporting/plan/tasks/todo/30-buyer-order-access/spec.md) | 🟠 blocked (chờ 96-link-activation-and-set-password, 98-google-login-links-pending-account) |
| Storefront | 2 | Customer order history/detail and Guest lookup | [storefront#53](../../../apps/storefront/docs/supporting/plan/tasks/todo/53-order-history-guest-lookup/spec.md) | 🟠 blocked (chờ be-demo#30) |
| Workspace | 2 | J7: Buyer B opens A's order; Staff calls an Admin action | J7 | ⚪ todo (Chưa build) |

### F12 Staff confirms a COD order to ĐANG ĐÓNG GÓI or cancels it with a reason

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 2 | Staff COD orders: list/detail, `allowedActions[]`, confirm to ĐANG ĐÓNG GÓI, cancel with reason, audit | [be-demo#53](../../../apps/backend/docs/supporting/plan/tasks/todo/53-staff-cod-order-operations/spec.md) | 🟠 blocked (chờ 51-order-stock-movements) |
| CMS | 2 | Restructure: Orders | [cms#06/11](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/11-orders.md) | ✅ done |
| CMS | 2 | Orders list/detail/history on be-demo#53; render `allowedActions[]`; confirm and cancel COD with reason | [cms#07/03](../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/03-cod-orders.md) | 🟠 blocked (chờ 02, be-demo#53) |
| CMS | 2 | UI hardening: Order detail reference | [cms#01/09](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/09-order-detail-reference.md) | ⚪ todo (ready-for-agent) |
| Workspace | 2 | J5: Staff confirms and packs; Staff cancels another with reason | J5 | ⚪ todo (Chưa build (be-demo#53)) |

### F20 Staff views Customers

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 2 | Back office views Customers and locks or unlocks them with a reason | [be-demo#101](../../../apps/backend/docs/supporting/plan/tasks/todo/101-back-office-customers.md) | ⚪ todo |
| CMS | 2 | Customers list and detail on the real API; lock and unlock with a reason | [cms#16](../../../apps/cms/docs/supporting/plan/tasks/todo/16-customers-view-and-lock.md) | 🟠 blocked (chờ be-demo#101) |
| CMS | 4 | Restructure: Customers | [cms#06/13](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/13-customers.md) | ✅ done |

### F24 Staff authors Products with Ready-to-wear and Bespoke offerings, garment type and Phom, Fabrics, lapel and collar styles, size charts and Suits

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 2 | Garment type, Phom and the Gender rule on Products | [be-demo#79](../../../apps/backend/docs/supporting/plan/tasks/todo/79-garment-type-fit-gender/spec.md) | ⚪ todo |
| Backend | 2 | Ready-to-wear and Bespoke offerings, the publish rule, optional weight and colourless images (Breaking Change) | [be-demo#80](../../../apps/backend/docs/supporting/plan/tasks/todo/80-product-offerings-publish-rule/spec.md) | 🟠 blocked (chờ 79-garment-type-fit-gender) |
| Backend | 2 | Fabrics, lapel and collar styles, each Bespoke Product's Fabric list | [be-demo#81](../../../apps/backend/docs/supporting/plan/tasks/todo/81-fabrics-and-style-options/spec.md) | 🟠 blocked (chờ 80-product-offerings-publish-rule) |
| Backend | 2 | Size charts per garment type and Gender | [be-demo#82](../../../apps/backend/docs/supporting/plan/tasks/todo/82-size-charts/spec.md) | 🟠 blocked (chờ 79-garment-type-fit-gender) |
| Backend | 2 | Suits link a jacket, trousers and an optional waistcoat; the cart holds only Variants | [be-demo#83](../../../apps/backend/docs/supporting/plan/tasks/todo/83-suits/spec.md) | 🟠 blocked (chờ 80-product-offerings-publish-rule) |
| CMS | 2 | Product editor for garment type, Phom and offerings; Fabrics, lapel and collar styles, size charts and Suits | chưa có, viết trước Phase 2 | 🔴 chưa có Ticket |

### F25 Shopper sees Ready-to-wear and Bespoke offerings (Price from, options), size charts, and buys a Suit as separate Variants

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 2 | Ready-to-wear and Bespoke offerings, the publish rule, optional weight and colourless images (Breaking Change) | [be-demo#80](../../../apps/backend/docs/supporting/plan/tasks/todo/80-product-offerings-publish-rule/spec.md) | 🟠 blocked (chờ 79-garment-type-fit-gender) |
| Backend | 2 | Fabrics, lapel and collar styles, each Bespoke Product's Fabric list | [be-demo#81](../../../apps/backend/docs/supporting/plan/tasks/todo/81-fabrics-and-style-options/spec.md) | 🟠 blocked (chờ 80-product-offerings-publish-rule) |
| Backend | 2 | Size charts per garment type and Gender | [be-demo#82](../../../apps/backend/docs/supporting/plan/tasks/todo/82-size-charts/spec.md) | 🟠 blocked (chờ 79-garment-type-fit-gender) |
| Backend | 2 | Suits link a jacket, trousers and an optional waistcoat; the cart holds only Variants | [be-demo#83](../../../apps/backend/docs/supporting/plan/tasks/todo/83-suits/spec.md) | 🟠 blocked (chờ 80-product-offerings-publish-rule) |
| Backend | 2 | Storefront listing, search and filters for offerings | [be-demo#84](../../../apps/backend/docs/supporting/plan/tasks/todo/84-storefront-offering-listing/spec.md) | 🟠 blocked (chờ 80-product-offerings-publish-rule) |
| Storefront | 2 | Listing and PDP for offerings, size chart, Suit with a size per item added as separate Variants | chưa có, viết trước Phase 2 | 🔴 chưa có Ticket |

## Phase 3

[Phase 3 — Online payment and GHN](phases/phase-3.md): 1/14 xong · 1 đang làm · 3 bị chặn · 6 chưa có Ticket · exit gate 0/7.

### F13 Buyer pays online (VNPay/MoMo), retries, Backend reconciles

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 3 | VNPay/MoMo attempts, retries, authenticated IPN, reconciliation | [be-demo#29](../../../apps/backend/docs/supporting/plan/tasks/todo/29-online-payment/spec.md) | 🔵 doing (in-progress) |
| Backend | 3 | Reservation rows (`inventory_reservations`) per ADR 0003; drop the `reserved_quantity` counter (before be-demo#29 part 02) | [be-demo#88](../../../apps/backend/docs/supporting/plan/tasks/todo/88-inventory-reservation-rows/spec.md) | ⚪ todo |
| CMS | 3 | Payment/COD details and reconciliation state | chưa có, viết trước Phase 3 | 🔴 chưa có Ticket |
| Storefront | 3 | VNPay/MoMo create/return UX; read payment state from Backend | chưa có, viết trước Phase 3 | 🔴 chưa có Ticket |
| Workspace | 3 | J6: VNPay fails → retry with MoMo → duplicate IPN | J6 | ⚪ todo (Chưa build (task 29)) |

### F14 GHN shipment, Staff handover, tracking, completion

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 3 | Idempotent GHN shipment, webhook/polling, fallback fee | [be-demo#32](../../../apps/backend/docs/supporting/plan/tasks/todo/32-ghn-fulfillment/spec.md) | 🟠 blocked (chờ 29-online-payment) |
| Backend | 3 | Staff handover, shipment flags, completion after 7 days | [be-demo#33](../../../apps/backend/docs/supporting/plan/tasks/todo/33-staff-order-operations/spec.md) | 🟠 blocked (chờ 32-ghn-fulfillment, 53-staff-cod-order-operations) |
| CMS | 3 | Handover, shipment/tracking and exception flags | chưa có, viết trước Phase 3 | 🔴 chưa có Ticket |
| Storefront | 3 | Shipping fee, tracking and order status | chưa có, viết trước Phase 3 | 🔴 chưa có Ticket |
| Storefront | 3 | Order status badge by locale | [storefront#04](../../../apps/storefront/docs/supporting/plan/tasks/done/04-order-status-badge-i18n/spec.md) | ✅ done |
| Workspace | 3 | J8: Staff handover → GHN stub → delivered | J8 | ⚪ todo (Chưa build (task 32)) |

### F15 Buyer cancels an order

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 3 | Buyer cancellation by COD/online state, restore stock/Voucher | [be-demo#31](../../../apps/backend/docs/supporting/plan/tasks/todo/31-buyer-cancellation/spec.md) | 🟠 blocked (chờ 29-online-payment) |
| Storefront | 3 | Buyer cancellation through Backend `allowedActions[]` | chưa có, viết trước Phase 3 | 🔴 chưa có Ticket |

### Khác: Deploy

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | Minimal AWS staging (API, PostgreSQL, Redis, mail) for E2E and later load tests | chưa có, viết trước Phase 3 | 🔴 chưa có Ticket |

## Phase 4

[Phase 4 — After-sales, notifications and compliance](phases/phase-4.md): 3/17 xong · 0 đang làm · 4 bị chặn · 7 chưa có Ticket · exit gate 0/6.

### F16 Staff records a return per line and refunds

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 0 | Design the after-delivery rules that be-demo#33 and #34 depend on | [be-demo#52](../../../apps/backend/docs/supporting/plan/tasks/done/52-after-delivery-rules-design/spec.md) | ✅ done |
| Backend | 4 | Staff returns by line/quantity, restock choice, manual idempotent refund | [be-demo#34](../../../apps/backend/docs/supporting/plan/tasks/todo/34-returns-refunds/spec.md) | 🟠 blocked (chờ 29-online-payment, 33-staff-order-operations) |
| CMS | 4 | Staff return by line and manual refund | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |
| Storefront | 4 | Return/refund status, realigned to the Backend per-line model | [storefront#06](../../../apps/storefront/docs/supporting/plan/tasks/todo/06-order-return-lifecycle/spec.md) | ⚪ todo |
| Workspace | 4 | J9: delivered → return → partial accept → refund | J9 | ⚪ todo (Chưa build (task 34)) |

### F17 Transactional email

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 4 | Transactional email through the outbox | [be-demo#35](../../../apps/backend/docs/supporting/plan/tasks/todo/35-order-notifications/spec.md) | 🟠 blocked (chờ 29-online-payment, 32-ghn-fulfillment, 34-returns-refunds) |

### F18 Consent, erasure, PII access audit

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 4 | Consent, erasure, PII access audit, operating settings, reporting/export | [be-demo#36](../../../apps/backend/docs/supporting/plan/tasks/todo/36-compliance-operations-reporting/spec.md) | 🟠 blocked (chờ 33-staff-order-operations, 34-returns-refunds, 96-link-activation-and-set-password, 101-back-office-customers) |
| CMS | 4 | Read-only audit/access logs and compliance requests | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |
| Storefront | 4 | Consent and data requests for Guest/Customer | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |

### F19 Admin operating settings

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 4 | Consent, erasure, PII access audit, operating settings, reporting/export | [be-demo#36](../../../apps/backend/docs/supporting/plan/tasks/todo/36-compliance-operations-reporting/spec.md) | 🟠 blocked (chờ 33-staff-order-operations, 34-returns-refunds, 96-link-activation-and-set-password, 101-back-office-customers) |
| CMS | 4 | Restructure: Settings and dashboard | [cms#06/14](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/14-settings-dashboard.md) | ✅ done |
| CMS | 4 | Admin operating settings on be-demo#36 | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |

### F21 Revenue report, export and dashboard (US-1003, P2)

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Backend | 4 | Consent, erasure, PII access audit, operating settings, reporting/export | [be-demo#36](../../../apps/backend/docs/supporting/plan/tasks/todo/36-compliance-operations-reporting/spec.md) | 🟠 blocked (chờ 33-staff-order-operations, 34-returns-refunds, 96-link-activation-and-set-password, 101-back-office-customers) |
| CMS | 4 | Restructure: Settings and dashboard | [cms#06/14](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/14-settings-dashboard.md) | ✅ done |
| CMS | 4 | Revenue report and export (US-1003, P2) | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |
| CMS | 4 | UI hardening: dashboard reference | [cms#01/12](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/12-dashboard-reference.md) | ⚪ todo (ready-for-agent) |

### F22 Approved legal and policy pages (no API)

| Repo | Phase | Làm gì | Ticket | Trạng thái |
|---|---|---|---|---|
| Storefront | 4 | Approved company, privacy, return, shipping, payment and complaint pages | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |

### Khác: Release

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | Backend MVP parent Ticket: closes when #26–#37 and #53 are done | [be-demo#25](../../../apps/backend/docs/supporting/plan/tasks/todo/25-mvp-commerce-end-to-end/spec.md) | 🟠 blocked (chờ 29-online-payment, 30-buyer-order-access, 31-buyer-cancellation, 32-ghn-fulfillment, 33-staff-order-operations, 34-returns-refunds, 35-order-notifications, 36-compliance-operations-reporting, 53-staff-cod-order-operations) |

### Khác: Customers

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | Restructure: Customers (cho F20) | [cms#06/13](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/13-customers.md) | ✅ done |
| CMS | Stock count on the real API (Customer list, detail and lock are cms#16 in Phase 2) | chưa có, viết trước Phase 4 | 🔴 chưa có Ticket |

### Khác: Foundation

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | Restructure: final reconcile | [cms#06/15](../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/15-final-reconcile.md) | ✅ done |

## Phase 5

[Phase 5 — Production readiness and go-live](phases/phase-5.md): 0/8 xong · 0 đang làm · 1 bị chặn · 5 chưa có Ticket · exit gate 0/6.

### Deploy

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Backend | AWS production: topology, secrets, migrations/rollback, workers, health, alerts | chưa có, viết trước Phase 5 | 🔴 chưa có Ticket |
| Backend | Backup/restore drill and incident/recovery runbooks | chưa có, viết trước Phase 5 | 🔴 chưa có Ticket |
| CMS | Production build, environment, API origin, smoke tests | chưa có, viết trước Phase 5 | 🔴 chưa có Ticket |
| Storefront | Production domain, HTTPS, cookies, locale, SEO, browser journeys | chưa có, viết trước Phase 5 | 🔴 chưa có Ticket |

### E2E

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Workspace | Load and correctness run on staging against the approved thresholds | chưa có, viết trước Phase 5 | 🔴 chưa có Ticket |

### UI

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| CMS | UI hardening: motion policy | [cms#01/14](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/14-motion-policy.md) | 🟠 blocked (chờ 13) |
| CMS | UI hardening: command palette | [cms#01/15](../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/15-command-palette.md) | ⚪ todo (ready-for-agent) |

### Dependencies

| Repo | Làm gì | Ticket | Trạng thái |
|---|---|---|---|
| Storefront | Major upgrades closed out of Dependabot: four GitHub Actions, Vitest 5, `@hookform/resolvers` 7 (ADR 0006) | [storefront#57](../../../apps/storefront/docs/supporting/plan/tasks/todo/57-major-dependency-upgrades/spec.md) | ⚪ todo |

## Cần xử lý

### ❌ Ticket mở nằm ngoài kế hoạch (5)

Mọi Ticket mở phải thuộc một Phase. Thêm nó vào Work breakdown (Carry-over = yes nếu có từ trước), hoặc chuyển sang `wontfix` trong repo của nó kèm lý do.

- **Backend** (0): không có
- **CMS** (0): không có
- **Storefront** (5): `docs/supporting/plan/tasks/todo/70-tailoring-consultation-form/spec.md`, `docs/supporting/plan/tasks/todo/71-home-3d-model-figure/spec.md`, `docs/supporting/plan/tasks/todo/75-pdp-3d-designer-fabric/spec.md`, `docs/supporting/plan/tasks/todo/77-listing-scroll-scene/spec.md`, `docs/supporting/plan/tasks/todo/78-ktx2-size-budget/spec.md`
- **Workspace** (0): không có

### ❌ Ticket sai trạng thái hoặc app (0)

Ticket ở `docs/supporting/plan/tasks/` dùng một bộ trạng thái (`todo`, `ready-for-agent`, `in-progress` trong `todo/`; `done`; `wontfix`) và `apps` chỉ gồm `backend`, `cms`, `storefront`.

Không có.

### Làm vượt Phase (1)

Chỉ việc đã bắt đầu trước quy tắc 2026-12-01 (be-demo#29) được giữ; việc mới phải đợi các Phase trước của cùng repo hết việc làm được.

- P3-PAY-BE be-demo#29 (Phase 3) đang làm trong khi Backend còn 25 việc làm được ở Phase trước: P0-IDN-BE-57, P0-CLK-BE, P0-CHK-BE-87, P0-CHK-BE-92, P1-INV-BE, P1-CAT-BE-76, P1-PRC-BE-55, P2-CRT-BE-69, P2-CRT-BE-70, P2-CRT-BE-71, P2-CRT-BE-72, P2-INV-BE-73, P2-IDN-BE-74, P2-IDN-BE-94, P2-IDN-BE-95, P2-IDN-BE-96, P2-IDN-BE-97, P2-IDN-BE-98, P2-IDN-BE-99, P2-IDN-BE-100, P2-IDN-BE-101, P2-AUD-BE-89, P2-CRT-BE-90, P2-ORD-BE-91, P2-OFR-BE-79

### Cảnh báo (0)

Không có.
