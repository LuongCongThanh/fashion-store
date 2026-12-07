# Plan review 2026-12-01

> Dated snapshot, written by hand: do not update it. It reviews the whole `business-implementation` plan against the three repositories. The current numbers are in status-2026-12-01 (`status-2026-12-01.md`, removed 2026-12-02; see git history) (audit). The living list of Features is [features](../business-implementation/features.md).

## 1. Summary

- **By Work Item (audit):** 5 of 95 done (5%), 1 in progress, 28 blocked, 24 with no Ticket.
- **By Feature (new rule): 0 of 22 Features are Feature Done.** Not one business capability has a Backend API, an integration in every application that exposes it, and real-API tests all at once.
- The Backend is ahead of the applications that consume it:
  - **Published in `openapi-v0.7.1`:** catalog, identity, Voucher, Sale Price, inventory (staff side), cart and COD checkout.
  - **Not built:** everything after an order is placed (orders, payment, GHN, returns, email, compliance).
- **CMS:** has screens for nearly every module, but no call is checked against the contract (`HasPaths = false`), every test is mocked, and 10 call-sites hit endpoints that do not exist.
- **Storefront:** only the catalog calls the real Backend. Auth, cart, checkout and orders run on MSW with old paths.
- **What blocks first:** the CMS typed boundary (cms#06/05–06), be-demo#51, the full-stack `e2e/` suite (workspace#01), and the contract pin bump to v0.7.1 in both applications.

## 2. Definition adopted in this review

The user decided on 2026-12-01 that a Feature is complete only when the Backend has the API and the applications have integrated and tested it. Refactor and foundation work is different, but each foundation must say which Features it makes completable.

Recorded as:

- [GLOSSARY](../../../GLOSSARY.md): **Feature**, **Feature Done**, **Foundation Work Item**.
- [README → Tracking progress](../business-implementation/rules.md#tracking): the three Feature Done conditions. In short:
  1. **Backend:** the API is in a published Contract Version, with e2e tests.
  2. **Each application that exposes it:** typed through the generated contract, with no mocks in the shipped code path, and tested.
  3. **Full stack:** the journey passes in `e2e/`.
- [features](../business-implementation/features.md): the 22 Features, a status cell per application, Work Items per Feature, and the foundations with the Features they unblock.
- Phases 1–4: the exit checklist now requires "Every Feature of this Phase is Feature Done".

## 3. Done

| What | Evidence |
|---|---|
| Contract `openapi-v0.7.1` published (P1-CON-BE) | Tag on the remote (2026-12-01 00:47), equal to `origin/dev`. The morning audit predates the tag |
| CMS restructure cms#06/01–03 (04 superseded by 04a/04b) | CMS Tickets |
| Backend Category, Product, Variant, options | e2e: `test/admin/catalog/*.e2e-spec.ts` (thorough: cycles, 409, races) |
| Backend identity | 11 e2e files in `test/storefront/auth/` (rate limit, token reuse) |
| Backend COD checkout | `test/storefront/checkout/checkout.e2e-spec.ts` (idempotent replay, stale quote, Voucher + COD limit) |
| Storefront catalog SSR on the real API (storefront#45–48) | Typed generated client. Tests run on a fixture harness, not the Backend |
| Category decisions category-e2e 04, 05, 07 | Resolved on 2026-11-19 in each issue's "Implementation handoff". Open only through Wayfinder bookkeeping |

## 4. Started but not finished

| Item | State | Risk |
|---|---|---|
| be-demo#29 online payment | VNPay/MoMo gateways and unit tests. **No controller, nothing in the contract** | Runs ahead of the Phase order while 7 earlier Backend Tickets are startable |
| cms#06/04c | `ready-for-human` | It is the real blocker of cms#06/05 (05 still names the superseded 04) |
| cms#01/07 Product list reference | Built on `feat/product-list-reference` on 2026-11-09, 266 tests green, waiting for visual approval | Blocks cms#01/08 rollout |
| CMS screens for Orders, Inventory, Customers, Settings, Dashboard | Built against invented endpoints, hidden behind permissions the API never grants | Their green tests prove nothing about the Backend. Inventory must be rewritten for the v0.7.1 paths |
| Storefront auth, cart, checkout, orders, cancellation, returns | Built on MSW with old paths (`/api/orders/`, `/api/auth/*/`) | With MSW off, these calls reach nothing |

## 5. Gaps this review found and fixed in the plan

| Gap | Fix |
|---|---|
| `scripts/audit.mjs` on Windows: blockers resolved to `(?)` and Tickets wrongly showed as blocked (be-demo#30, #53, storefront#33); links had `\` | Path matching accepts both separators. Report links always use `/` |
| Phase 3 said "Tickets are a Phase 2 exit item", but Phase 2's exit checklist lacked it | Added to Phase 2 |
| J5 pointed at be-demo task 33. Its scope is now be-demo#53 | `critical-journeys.md` updated |
| Phase 1 item "verify Cart/Quote/COD" had no Work Item. Many published endpoints have no e2e | New **P1-TST-BE** |
| CMS pin bump to v0.7.1 had no Work Item | New **P1-CON-CMS** |
| cms#05/07 needs an inventory list and movement history. No Backend Ticket provides them (be-demo#51 only records movements) | New **P2-INV-BE** |
| Voucher had a CMS restructure but no real-API acceptance | New **P2-VCH-CMS** |
| CMS Customers has no Backend API Ticket (be-demo#36 only audits access) | New **P4-CUS-BE** |
| Release Gates had no person or date | Person and Deadline columns added, still unassigned |
| No ordered "next Tickets" per repository | [Roadmap → Order of work](../business-implementation/rules.md#order-of-work) |

Adding the new `NEW` rows reopens the Phase 0 exit item "every Phase 1 and 2 Work Item has a Ticket". That is now correctly unchecked.

## 6. Integration matrix: Backend API → CMS / Storefront → tests

The full table is in [features](../business-implementation/features.md#feature-status).

| Backend has it | CMS integrated | Storefront integrated | Tests |
|---|---|---|---|
| Category, Product, options, images, Sale Price, Voucher, Staff accounts and roles | Real paths, **untyped** (`HasPaths = false`, hand casts) | Catalog read only; **SalePrice ignored** by `catalog.mapper.ts` | Backend: good for catalog and identity, none for Sale Price, Voucher CRUD, roles, presign. CMS: mocked. Storefront: fixture harness |
| Category images and translations, Languages (new in v0.7.1) | Not wired | — | Backend e2e only |
| Inventory adjust, count, confirm | Calls `/inventory/...`, which does not exist | — | Backend: unit tests and one race e2e |
| Cart, quote, COD, `/me`, addresses, Google login (new in v0.7.1) | — | MSW, old paths | Backend: checkout e2e only. Cart has unit tests only |
| Orders, payment, GHN, returns, email, compliance, settings, reports, Staff Customers | Screens on invented endpoints (orders, customers, settings, dashboard) | MSW (orders, cancel, return) | None |

Facts that bound every row: the CMS and Storefront still pin `openapi-v0.7.0`, and `e2e/` does not exist, so no journey can run.

## 7. Foundations needed for Features to finish

In the order the Features need them (detail in [features](../business-implementation/phases/phase-0.md#foundations-and-the-features-they-unblock)):

1. **CMS typed boundary** (cms#06/05 → 06): needed by every CMS Feature.
2. **Contract pin bump to v0.7.1** (P1-CON-CMS; inside storefront#50): F01, F06, F08, F09, F10.
3. **Full-stack E2E suite** (workspace#01): every Feature with a journey.
4. **Backend e2e for published endpoints** (P1-TST-BE): F02, F03, F05–F08.
5. **Storefront off MSW** (storefront#49–53): F04, F06, F08, F09, F11.
6. **CMS module restructure** (cms#06/07–15): one per Feature, done in the Phase that integrates it.

Foundations that name **no Feature** and wait until one is named: P1-FND-BE-56 (boundary cleanup), P1-FND-CMS-NODE (Node 24), P1-FND-SF-33 (`/admin` guard).

## 8. Planned work by Phase (Tickets still to create)

| Phase | Work Items with no Ticket |
|---|---|
| 1 | P1-FND-CMS-NODE, P1-TST-BE, P1-CON-CMS |
| 2 | P2-INV-BE, P2-VCH-CMS |
| 3 | P3-DEP-BE, P3-PAY-CMS, P3-SHP-CMS, P3-PAY-SF, P3-SHP-SF, P3-CNL-SF |
| 4 | P4-CUS-BE, P4-CUS-CMS, P4-SET-CMS, P4-RET-CMS, P4-CMP-CMS, P4-RPT-CMS, P4-CMP-SF, P4-CNT-SF |
| 5 | P5-DEP-BE, P5-OPS-BE, P5-DEP-CMS, P5-DEP-SF, P5-E2E-LOAD |

The Phase 1 and 2 Tickets are needed now, because those Phases are open.

## 9. Phase 0 decision list

| Item | Real state | What is needed | Proposal |
|---|---|---|---|
| category-e2e/04 visibility and filter | Decided on 2026-11-19 (hidden parent → whole branch 404; Products still show in search) | Close the issue | Mark resolved; the Storefront side is checked in storefront#49 |
| category-e2e/05 management and ordering | Decided on 2026-11-19 (keep `sortOrder` and drag-to-reparent, no batch reorder) | Close the issue | Mark resolved; cache and UI feedback are accepted in cms#07/01 |
| category-e2e/07 translation lifecycle | Decided on 2026-11-19 (Google Translation v2, PENDING/FAILED/REVIEW, backfill on key) | Close the issue. Whether to switch the key on for launch is a Release Gate question | Mark resolved; add "Translation key on or off at launch" to the Business/Operations gate |
| cms#01/07 Product list reference | Built, waiting for approval | A person looks at desktop and 375px, light and dark | Approve or list changes in one review |
| cms#05/07 Tier 1 contract needs | `ready-for-human`. Its answers feed be-demo#53 and the new P2-INV-BE | The Backend side reads it and records answers under `## Comments` | Do it while writing the P2-INV-BE Ticket |
| be-demo#52 after-delivery design | Documentation only, rules decided on 2026-11-29 | One open choice: keep or drop `return_shipping_paid_by` | Drop it (derivable from `reason`, BR-RET-06). Then an agent can do the rest |

So 3 of the 6 Phase 0 items only need closing, and 1 more is agent work once one column choice is made.

## 10. Decisions still open for the user

1. **Relax the cms#06 chain.** Only 06 → 07 → 08 are real dependencies. Issues 09–14 need only 07, and 13 also needs 11. Running parallel tracks after the 07 pilot would shorten Phase 2. But cms#06's spec records the user's choice of 2026-11-30, "work one issue at a time, stop for review after each". Changing it needs the user.
2. **CMS UI hardening (cms#01).** Is it part of a Feature's Done, or polish that can follow the Feature?
3. **Foundations with no Feature** (be-demo#56, CMS Node 24, storefront#33). Name a Feature for each, or move them to `wontfix` or later.
4. **Wishlist.** It exists on the Storefront on MSW, with no user story and no Backend endpoint. Drop it from the shipped code, or add a story?
5. **Release Gate persons and dates.** Names are needed in First Last form.

## 11. Phase 0 becomes the foundation phase (later the same day)

The user decided that **Phase 0 holds the foundation of every repository, and each repository finishes it before starting a Feature.** The audit enforces this through its existing "Làm vượt Phase" rule, so no new tooling was needed. [Phase 0](../business-implementation/phases/phase-0.md) now holds the Work breakdown, four foundation checklists and the open decisions. Phase 1 is renamed "Catalog Features".

### 11.1 Foundation already done

| Repo | Done | Evidence |
|---|---|---|
| Backend | Contract `openapi-v0.7.1` published; architecture migration (tasks 38–40, 49); automatic contract tagging; the `e2e-test` CI job with PostgreSQL, migrations and seed | Tags, `.github/workflows/ci.yml` |
| CMS | cms#06/01, 02, 03, 04a, 04b, 04c (PR #101, merged today, its issue was still `ready-for-human`) | CMS commits |
| Storefront | Generated client with a CI drift check; catalog on the typed client (storefront#45–48) | `ci.yml`, storefront Tickets |
| Workspace | Audit script (Windows path fix today), daily `Workspace` workflow, shared PR checks, ADR 0001–0005 | This repository |

Correction to section 1 of this review's discussion: the Backend CI **does** run e2e (`e2e-test`). It lacks Redis, is not a required check, and has no coverage report of contract operations. Ticket 58 adds these.

### 11.2 Foundation Tickets written today

Every Ticket follows its repository's format and conventions, names the files, helpers and tests to change, and states the design constraints: single responsibility, injected dependencies, one public entry per module, no behaviour change, and bugs found by tests recorded as follow-ups.

| Repo | Order | Ticket | Work Item | Scope |
|---|---|---|---|---|
| Backend | 1 | be-demo#58 | P0-CI-BE | Redis service, required check, contract-operation coverage report (`--strict`), shared fixtures in `test/support/` |
| Backend | 2 (parallel) | be-demo#59–64 | P0-TST-BE-CART, -PRC, -INV, -IDN, -CHK, -IMG | e2e for cart, Sale Price + Voucher, inventory, identity gaps, checkout concurrency, image presign |
| Backend | parallel | be-demo#57 (moved to Phase 0) | P0-IDN-BE-57 | ADR and enforcement for the `users` table owner |
| Backend | — | be-demo#56 → `wontfix` | — | Deferred until after go-live |
| CMS | now | cms#08/01 | P0-CON-CMS | Pin v0.7.1 (25 paths added, none removed); lands before cms#06/06 |
| CMS | now | cms#06/04d | P0-FND-CMS-04D | Styles and PWA |
| CMS | 1→4 | cms#06/05a → 05b → 05c → 05d | P0-FND-CMS-05A–D | Runtime/QueryClient; session (5xx and cache-clear tests); auth module with every `useAuth` consumer moved, no alias; layouts/router |
| CMS | 5 | cms#06/06 | P0-FND-CMS-06 | Typed proof; every auth/session call typed |
| CMS | 6→7 | cms#06/07 → 08 | P0-CAT-CMS-PILOT, -OPT | Products pilot, then Categories/options |
| CMS | after 06 | cms#08/02 | P0-FND-CMS-NOCON | 10 call-sites marked `blocked-no-contract`; checklist paths fixed |
| CMS | any gap | cms#08/03, cms#01/01, cms#01/02 | P0-FND-CMS-NODE, -UI01, -UI02 | Node 24; UI baseline; formatters (path fixed to post-04c layout) |
| Storefront | 1 | storefront#54 | P0-FND-SF-API | Pin v0.7.1; `openapi-fetch`; `createBackendClient` with an injected `SessionStore`, one shared refresh, typed `ApiErrorCode`; per-request server client |
| Storefront | 2 | storefront#55 | P0-FND-SF-MOCK | MSW unreachable in production (lint rule and build-output check); `real-backend` Playwright config; wishlist behind `IS_WISHLIST_ENABLED = IS_API_MOCKING` |
| Storefront | any | storefront#33 | P0-FND-SF-33 | `/admin` guard removed |
| Workspace | any | workspace#01 | P0-E2E-WS | `e2e/` suite, nightly |

Also written: be-demo#65 (P2-INV-BE, inventory list and movement history API) and cms#07/05 (P2-VCH-CMS). Edits: storefront#50 now owns only screens and flows, blocked by 54 and 55. cms#06 runs as parallel tracks after 07. category-e2e 04, 05 and 07 are resolved.

### 11.3 Contract issues the Ticket writers found

1. **Refresh cookie scope.** It is `Path=/api/v1/auth; SameSite=Strict`, so server-rendered Storefront pages cannot know who is logged in. storefront#50 now loads account and checkout data in the browser. Changing this needs a Backend decision.
2. **Error body.** The Backend returns `{statusCode, message, requestId}`, which the Storefront parser does not read, so every real error shows as `UNKNOWN_ERROR`. storefront#54 fixes this.
3. **Guest cart header.** The guest cart is keyed by an `X-Cart-Session` **header**, not a cookie, and the header is **missing from the OpenAPI file**. storefront#51 still says cookie. This needs a decision, then a contract fix.
4. **`onShelfQuantity`.** In the Backend it means stock on hand, which differs from the glossary's on-shelf quantity. Inventory may also not call catalog. be-demo#65 needs both decided.
5. **Probable bugs** that the e2e Tickets will confirm: a bad UUID may return 500 (Prisma `P2023` not mapped); an expired guest cart may return 409 instead of a new cart.

### 11.4 State of the branches

| Repo | Branch | State |
|---|---|---|
| Backend | `docs/58-phase-0-foundation-tickets` | **Staged, not committed**: the pre-commit hook fails in this checkout because `core.symlinks=false` breaks `agents:check`, and `node_modules` is damaged |
| CMS | `docs/08-phase-0-foundation-tickets` | Committed `6a7a0f1`, `fc22a2f`; not pushed |
| Storefront | `docs/54-phase-0-foundation-tickets` | Committed `89bd986`; not pushed |
| Workspace | current working tree | Uncommitted plan changes |

### 11.5 Decisions taken after the Tickets were written

| Decision | Applied in |
|---|---|
| The Backend environment is fixed (symlinks, `npm ci`) before its Tickets are committed; no hook is bypassed | Backend branch stays staged |
| Push and open a PR per repository | CMS, Storefront and workspace PRs; Backend after the environment fix |
| `openapi-fetch` is accepted | storefront#54 |
| Wishlist is not hidden; its API is integrated later (Feature F23) | storefront#55 no longer touches wishlist; [features](../business-implementation/features.md) |
| The guest cart keeps the `X-Cart-Session` header and the contract declares it | be-demo#66 (P0-CON-BE-CART); storefront#51 now uses the header and waits on be-demo#66 |
| cms#06/09 and 10 join Phase 0, their API being published | [Phase 0](../business-implementation/phases/phase-0.md); CMS issues carry the P0 Work Items |
| Release Gate owners: agreed to assign, names still to be given | [release gates](../business-implementation/phases/phase-5.md#release-gates) |
