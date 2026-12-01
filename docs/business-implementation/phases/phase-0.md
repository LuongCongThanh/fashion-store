# Phase 0 — Foundation and decisions

**Goal:** each repository gets the foundation its Features need, and the business decisions that later Phases depend on are made. Decided on 2026-12-01: **a repository finishes its Phase 0 Work Items before it starts any Feature.** The audit enforces this through its "Làm vượt Phase" rule, repository by repository.

```mermaid
flowchart LR
    subgraph BE["Backend"]
        B1["CI runs e2e (58)"] --> B2["e2e gaps (59–64)"]
        B3["users owner (57)"]
    end
    subgraph CMS["CMS"]
        C1["pin latest contract"] --> C6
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

What counts as a foundation, and the two exceptions to "foundation first" (be-demo#29, be-demo#54): [definition of done](../rules/definition-of-done.md#foundation) and [order of work](../rules/tracking.md#order-of-work). Which Features each foundation unblocks: [foundations](../foundations.md).

## Work breakdown

| ID | Module | Repo | Work | Ticket | Carry-over |
|---|---|---|---|---|---|
| P0-CON-BE | Contract | Backend | Publish the Contract Version that carries cart, checkout, inventory and Customer profile | CONTRACT | yes |
| P0-CI-BE | Foundation | Backend | The existing `e2e-test` CI job gets Redis, becomes a required check, and reports contract operations no e2e exercises; shared e2e fixtures | [be-demo#58][be-58] |  |
| P0-TST-BE-CART | Foundation | Backend | e2e: cart (Guest cookie, Customer, merge, limits, availability) | [be-demo#59][be-59] |  |
| P0-TST-BE-PRC | Foundation | Backend | e2e: Sale Price and Voucher admin | [be-demo#60][be-60] |  |
| P0-TST-BE-INV | Foundation | Backend | e2e: inventory adjust, count, confirm over HTTP | [be-demo#61][be-61] |  |
| P0-TST-BE-IDN | Foundation | Backend | e2e: Google login, `/me`, addresses, roles and role assignment | [be-demo#62][be-62] |  |
| P0-TST-BE-CHK | Foundation | Backend | e2e: checkout concurrency (last unit, concurrent double submit, changed price/stock) | [be-demo#63][be-63] |  |
| P0-TST-BE-IMG | Foundation | Backend | e2e: Product image presign → attach → primary → delete | [be-demo#64][be-64] |  |
| P0-CON-BE-CART | Contract | Backend | Declare the `X-Cart-Session` header in the API Contract (next patch, released by CI) | [be-demo#66][be-66] |  |
| P0-CON-BE-GUARD | Contract | Backend | CI fails when a dependency update changes `openapi.json`, so a Contract Version changes only on purpose | [be-demo#68][be-68] |  |
| P0-IDN-BE-57 | Foundation | Backend | Decide and enforce the owner of the `users` table | [be-demo#57][be-57] | yes |
| P0-RET-BE | Returns | Backend | Design the after-delivery rules that be-demo#33 and #34 depend on | [be-demo#52][be-52] | yes |
| P0-FND-CMS-01 | Foundation | CMS | Restructure: inventory and baseline | [cms#06/01][cms-06-01] | yes |
| P0-FND-CMS-02 | Foundation | CMS | Restructure: naming and boundaries | [cms#06/02][cms-06-02] | yes |
| P0-FND-CMS-03 | Foundation | CMS | Restructure: Backend HTTP foundation | [cms#06/03][cms-06-03] | yes |
| P0-FND-CMS-04 | Foundation | CMS | Restructure: shared, i18n, testing | [cms#06/04][cms-06-04] | yes |
| P0-FND-CMS-04D | Foundation | CMS | Restructure: styles and PWA | [cms#06/04d][cms-06-04d] | yes |
| P0-FND-CMS-05A | Foundation | CMS | Restructure: runtime, providers, QueryClient factory | [cms#06/05a][cms-06-05a] | yes |
| P0-FND-CMS-05B | Foundation | CMS | Restructure: session into `integrations/backend/session` | [cms#06/05b][cms-06-05b] | yes |
| P0-FND-CMS-05C | Foundation | CMS | Restructure: auth module and its public entry, every consumer moved | [cms#06/05c][cms-06-05c] | yes |
| P0-FND-CMS-05D | Foundation | CMS | Restructure: layouts and router | [cms#06/05d][cms-06-05d] | yes |
| P0-FND-CMS-06 | Foundation | CMS | Typed endpoint proof; every auth/session call typed | [cms#06/06][cms-06-06] | yes |
| P0-CON-CMS | Contract | CMS | Pin the latest Contract Version, run `gen:api`, fix what breaks | [cms#08/01][cms-08-01] |  |
| P0-CAT-CMS-PILOT | Catalog | CMS | Restructure: Products pilot | [cms#06/07][cms-06-07] | yes |
| P0-CAT-CMS-OPT | Catalog | CMS | Restructure: Categories and options | [cms#06/08][cms-06-08] | yes |
| P0-IDN-CMS-09 | Identity | CMS | Restructure: accounts and roles (API already in v0.7.1) | [cms#06/09][cms-06-09] | yes |
| P0-VCH-CMS-10 | Voucher | CMS | Restructure: Vouchers (API already in v0.7.1) | [cms#06/10][cms-06-10] | yes |
| P0-FND-CMS-NOCON | Foundation | CMS | Mark the 10 no-contract call-sites `blocked-no-contract`, keep them hidden, refresh the API checklist paths | [cms#08/02][cms-08-02] |  |
| P0-FND-CMS-NODE | Foundation | CMS | Upgrade the CMS to Node 24 like the Backend and Storefront | [cms#08/03][cms-08-03] | yes |
| P0-FND-CMS-UI01 | Foundation | CMS | UI hardening: reconcile the inventory baseline | [cms#01/01][cms-01-01] | yes |
| P0-FND-CMS-UI02 | Foundation | CMS | UI hardening: shared formatters | [cms#01/02][cms-01-02] | yes |
| P0-ORD-CMS | Orders | CMS | List what the CMS needs from the Tier 1 API contract | [cms#05/07][cms-05-07] | yes |
| P0-CAT-CMS-DEC04 | Catalog | CMS | Decide the Category visibility and product filter contract (resolved 2026-11-19) | [category-e2e/04][cat-04] | yes |
| P0-CAT-CMS-DEC05 | Catalog | CMS | Decide Category management and ordering (resolved 2026-11-19) | [category-e2e/05][cat-05] | yes |
| P0-CAT-CMS-DEC07 | Catalog | CMS | Decide the Category auto-translation lifecycle (resolved 2026-11-19) | [category-e2e/07][cat-07] | yes |
| P0-CAT-CMS-UI | Catalog | CMS | Approve the Product list reference design | [cms#01/07][cms-01-07] | yes |
| P0-FND-SF-API | Foundation | Storefront | Pin the latest Contract Version; one `/api/v1` client: auth header, one refresh on 401, cookie, per-request SSR session | [storefront#54][sf-54] |  |
| P0-FND-SF-MOCK | Foundation | Storefront | No MSW in a production build; Playwright project on a real Backend | [storefront#55][sf-55] |  |
| P0-FND-SF-33 | Foundation | Storefront | Remove the `/admin` guard from the proxy | [storefront#33][sf-33] | yes |
| P0-E2E-WS | E2E | Workspace | Build the `e2e/` suite: runner, start-up script, reset, seed, artifacts, nightly ([ADR 0003][adr-3]) | [workspace#01][ws-01] |  |
| P0-FND-BE-WIN | Foundation | Backend | `agents:check` and its pre-commit hook pass on a Windows checkout without symlinks; Windows CI job | [be-demo#67][be-67] |  |
| P0-FND-CMS-TEST | Foundation | CMS | Stabilise slow tests that hit the 5 s timeout (`eslint.config.spec.ts`, `ProductListView.spec.ts`) | [cms#08/04][cms-08-04] |  |
| P0-FND-CMS-UICHECK | Foundation | CMS | Guide to run the CMS locally and check the UI with a real login; Playwright MCP output in the repo | [cms#08/05][cms-08-05] |  |
| P0-FND-SF-WIN | Foundation | Storefront | Tooling tests pass on Windows; Windows CI job | [storefront#56][sf-56] |  |
| P0-FND-WS-AUDIT | Foundation | Workspace | Tests for `scripts/audit.mjs`, on Linux and Windows | [workspace#02][ws-02] |  |
| P0-FND-WS-SYNC | Foundation | Workspace | Open sync PRs when `shared/` changes; one source for required checks; alert on red scheduled runs | [workspace#03][ws-03] |  |
| P0-FND-WS-AGENTDOCS | Foundation | Workspace | Shared Ticket conventions, PR draft and stacked-PR rules, CI job table | [workspace#04][ws-04] |  |
| P0-FND-WS-DOCS | Foundation | Workspace | Local `docs:check` for the workspace | [workspace#05][ws-05] |  |
| P0-FND-WS-DOCTOR | Foundation | Workspace | `scripts/doctor` checks the developer machine | [workspace#06][ws-06] |  |

## Foundation checklists

### Backend

- [ ] The `e2e-test` CI job runs with PostgreSQL and Redis on every PR and is a required check.
- [ ] Every operation of the latest Contract Version is exercised by at least one e2e test (happy path, permission, validation); the CI report lists none missing.
- [ ] Cart/Quote/COD race and idempotency cases pass.
- [ ] The `users` table owner is recorded in an ADR and enforced by lint or test.

### CMS

- [ ] cms#06/04d–10 merged (09 and 10 joined Phase 0 on 2026-12-01: their API is published).
- [ ] `HasPaths = true`: a wrong path, body or response fails `typecheck`.
- [ ] Every call-site to a published endpoint is typed; every other call-site is `blocked-no-contract` and hidden.
- [ ] Pinned the latest Contract Version; `gen:api` leaves no diff.
- [ ] Node 24 locally and in CI.
- [ ] The API contract checklist matches today's source paths.

### Storefront

- [ ] Pinned the latest Contract Version; the CI drift check passes.
- [ ] Every Backend call goes through the one `/api/v1` client; refresh, cookie and SSR session isolation have tests.
- [ ] An automated check proves a production build contains no MSW.
- [ ] A Playwright project runs against a local Backend.
- [ ] The `/admin` guard is gone. Wishlist stays visible; it gets its API later (F23).

### Workspace

- [ ] `e2e/` starts the three applications in production build with MSW off, resets and seeds the database, and stores trace, video and logs on failure.
- [ ] The nightly workflow runs it. J0 runs; a J0 failure is filed against Feature F04, not this Phase.

## Decisions

Phase 0 closes when these open [decisions](../decisions.md#open) are made:

- [ ] Return model and after-delivery design ([be-demo#52][be-52]).
- [ ] Tier 1 contract needs answered ([cms#05/07][cms-05-07]).
- [ ] Product list reference approved ([cms#01/07][cms-01-07]).
- [ ] Every Release Gate has a person and a deadline ([release gates](../release-gates.md)).

## Phase exit checklist

- [ ] Every Work Item above is done, and the four foundation checklists are checked with evidence.
- [ ] The four decisions above are made.
- [ ] No consumer implementation assumes an unpublished OpenAPI contract.
- [ ] Every Phase 1 and Phase 2 Work Item has a Ticket (no `NEW` left in those Phases).

[cms-05-07]: ../../../cms/docs/plan/tasks/todo/05-three-repo-restructure/issues/07-tier1-contract-needs.md
[cms-01-07]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md
[cms-01-01]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/01-reconcile-inventory-baseline.md
[cms-01-02]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/02-shared-formatters.md
[cms-06-01]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/01-inventory-baseline.md
[cms-06-02]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/02-naming-boundaries.md
[cms-06-03]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/03-backend-foundation.md
[cms-06-04]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/04-shared-i18n-testing.md
[cms-06-04d]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/04d-styles-pwa.md
[cms-06-05a]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/05a-runtime-providers.md
[cms-06-05b]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/05b-session.md
[cms-06-05c]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/05c-auth-module.md
[cms-06-05d]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/05d-layouts-router.md
[cms-08-01]: ../../../cms/docs/plan/tasks/todo/08-phase-0-foundation/issues/01-contract-pin-latest.md
[cms-08-02]: ../../../cms/docs/plan/tasks/todo/08-phase-0-foundation/issues/02-no-contract-call-sites.md
[cms-08-03]: ../../../cms/docs/plan/tasks/todo/08-phase-0-foundation/issues/03-node-24.md
[cms-06-06]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/06-typed-endpoint-proof.md
[cms-06-07]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/07-products-pilot.md
[cms-06-08]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/08-categories-options.md
[cat-04]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/04-visibility-product-contract.md
[cat-05]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/05-cms-management.md
[cat-07]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/07-translation-lifecycle.md
[be-52]: ../../../be-demo/docs/plan/tasks/todo/52-after-delivery-rules-design/spec.md
[be-57]: ../../../be-demo/docs/plan/tasks/todo/57-users-table-ownership/spec.md
[sf-33]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/33-remove-admin-route-guard/spec.md
[ws-01]: ../../plan/tasks/todo/01-full-stack-e2e-suite/spec.md
[adr-3]: ../../adr/0003-full-stack-e2e-in-workspace.md
[sf-54]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/54-api-client-foundation/spec.md
[sf-55]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/55-mock-boundary-real-backend-e2e/spec.md
[be-58]: ../../../be-demo/docs/plan/tasks/todo/58-e2e-ci-gate/spec.md
[be-59]: ../../../be-demo/docs/plan/tasks/todo/59-cart-e2e/spec.md
[be-60]: ../../../be-demo/docs/plan/tasks/todo/60-sale-price-voucher-e2e/spec.md
[be-61]: ../../../be-demo/docs/plan/tasks/todo/61-inventory-http-e2e/spec.md
[be-62]: ../../../be-demo/docs/plan/tasks/todo/62-identity-e2e-gaps/spec.md
[be-63]: ../../../be-demo/docs/plan/tasks/todo/63-checkout-concurrency-e2e/spec.md
[be-64]: ../../../be-demo/docs/plan/tasks/todo/64-product-image-presign-e2e/spec.md
[cms-06-09]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/09-accounts-roles.md
[cms-06-10]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/10-vouchers.md
[be-66]: ../../../be-demo/docs/plan/tasks/todo/66-cart-session-header-contract/spec.md
[be-67]: ../../../be-demo/docs/plan/tasks/todo/67-agents-check-windows/spec.md
[be-68]: ../../../be-demo/docs/plan/tasks/todo/68-contract-change-from-dependency/spec.md
[cms-08-04]: ../../../cms/docs/plan/tasks/todo/08-phase-0-foundation/issues/04-test-timeouts.md
[cms-08-05]: ../../../cms/docs/plan/tasks/todo/08-phase-0-foundation/issues/05-local-ui-check-guide.md
[sf-56]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/56-windows-tooling-tests/spec.md
[ws-02]: ../../plan/tasks/todo/02-audit-tests/spec.md
[ws-03]: ../../plan/tasks/todo/03-shared-sync-automation/spec.md
[ws-04]: ../../plan/tasks/todo/04-shared-agent-docs/spec.md
[ws-05]: ../../plan/tasks/todo/05-workspace-docs-check/spec.md
[ws-06]: ../../plan/tasks/todo/06-doctor/spec.md
