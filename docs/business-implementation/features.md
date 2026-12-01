# Features and their foundations

Living. The one list of [Features](../../GLOSSARY.md) of the MVP, what each application has delivered for them, and the [Foundation Work Items](../../GLOSSARY.md) they wait on. A Phase exit needs every Feature of that Phase to be **Feature Done** (rule in [README](README.md#tracking-progress)). Foundations are Phase 0 ([phase 0](phases/phase-0.md)): a repository finishes them before its Features.

Columns per application: ✅ meets its part of Feature Done · 🟡 exists but misses a condition (named) · ❌ missing · — the application does not expose this Feature. Evidence is the review of 2026-12-01 ([review](review-2026-12-01.md)); update a cell only with new evidence.

Shared facts behind the cells (2026-12-01):

- The latest Contract Version is `openapi-v0.7.1`; CMS and Storefront still pin `openapi-v0.7.0`.
- **CMS:** `httpClient.ts` sets `HasPaths = false`, so no CMS call is checked against the contract. Every test runs on `axios-mock-adapter` or Playwright stubs. No CMS Feature can be ✅ until cms#06/06 is done.
- **Storefront:** only the catalog calls the real Backend. Everything else is MSW on old paths (`/api/orders/`, `/api/auth/*/`). Its e2e runs on a fixture harness, not the Backend.
- **Full stack:** no journey runs yet, because `e2e/` does not exist (workspace#01).

## Feature status

| ID | Feature | Phase | Backend | CMS | Storefront | Journey | Feature Done |
|---|---|---|---|---|---|---|---|
| F01 | Staff manages the Category tree, images and translations | 1 | ✅ API and thorough e2e | 🟡 real paths, untyped, mocked tests; images/translations from v0.7.1 not wired | — (read side is F04) | — | ❌ |
| F02 | Staff authors a Product: Variants, sizes/colours, images, `draft` → `active` → `archived` | 1 | 🟡 no e2e for image presign | 🟡 untyped; images, variants, sizes, colours untested | — | — | ❌ |
| F03 | Staff schedules Sale Prices | 1 | 🟡 no e2e (unit only); deadlock be-demo#55 | 🟡 untyped, no tests | 🟡 `salePrice`/`effectivePrice` not mapped: PDP and cards show list price | — | ❌ |
| F04 | Shopper browses Home, Category, search and PDP | 1 | ✅ | — | 🟡 real API and typed, but tests use a fixture harness; storefront#49 todo | J0 ❌ | ❌ |
| F05 | Staff logs in, keeps the session, manages accounts and roles | 2 | 🟡 no e2e for role CRUD/assignment | 🟡 real paths, untyped, mocked tests | — | J7 ❌ | ❌ |
| F06 | Customer registers, logs in (incl. Google), refreshes, logs out, edits profile and addresses | 2 | 🟡 no e2e for Google, `PATCH /me`, addresses; be-demo#54 (locked account) | — | ❌ MSW on old paths; no Google UI | — | ❌ |
| F07 | Staff manages Vouchers | 2 | 🟡 no e2e for Voucher CRUD | 🟡 untyped, no tests | — (applied in F09) | — | ❌ |
| F08 | Shopper keeps a cart: Guest cookie, merge on login, availability | 2 | 🟡 API published, unit tests only | — | ❌ local store + MSW | J4 ❌ | ❌ |
| F09 | Shopper gets a quote with a Voucher and places a COD order | 2 | ✅ 4 e2e cases; stock movement be-demo#51 open | — | ❌ MSW; no Voucher input | J1, J2, J3 ❌ | ❌ |
| F10 | Staff sees stock, adjusts, counts and reads the movement history | 2 | ❌ no list or movement-history endpoint; no HTTP e2e | ❌ calls `/inventory/...` that does not exist | — | — | ❌ |
| F11 | Buyer sees own orders; Guest looks an order up | 2 | ❌ be-demo#30 | — | ❌ MSW | J7 ❌ | ❌ |
| F12 | Staff confirms a COD order to ĐANG ĐÓNG GÓI or cancels it with a reason | 2 | ❌ be-demo#53 | ❌ calls `/orders` that does not exist; no actions | — | J5 ❌ | ❌ |
| F13 | Buyer pays online (VNPay/MoMo), retries, Backend reconciles | 3 | ❌ be-demo#29: gateways, no controller | ❌ display only | ❌ | J6 ❌ | ❌ |
| F14 | GHN shipment, Staff handover, tracking, completion | 3 | ❌ be-demo#32, #33 | ❌ display only | ❌ | J8 ❌ | ❌ |
| F15 | Buyer cancels an order | 3 | ❌ be-demo#31 | — | ❌ MSW | — | ❌ |
| F16 | Staff records a return per line and refunds | 4 | ❌ be-demo#52, #34 | ❌ | ❌ MSW, whole-order model (storefront#06) | J9 ❌ | ❌ |
| F17 | Transactional email | 4 | ❌ be-demo#35 | — | — | J1 email ❌ | ❌ |
| F18 | Consent, erasure, PII access audit | 4 | ❌ be-demo#36 | ❌ | ❌ | — | ❌ |
| F19 | Admin operating settings | 4 | ❌ be-demo#36 | ❌ calls `/settings/store` that does not exist | — | — | ❌ |
| F20 | Staff views Customers | 4 | ❌ **no Ticket** | ❌ calls `/customers` that does not exist | — | — | ❌ |
| F21 | Revenue report, export and dashboard (US-1003, P2) | 4 | ❌ be-demo#36 | ❌ `/dashboard/*` does not exist | — | — | ❌ |
| F22 | Approved legal and policy pages (no API) | 4 | — | — | ❌ | — | ❌ |
| F23 | Customer keeps a wishlist | not assigned | ❌ no story, no endpoint | — | 🟡 UI on MSW | — | ❌ |

**0 of 23 Features are Feature Done.** F04 and F01 are closest.

## Work Items per Feature

Work Item IDs are those of the Phase Work breakdowns. `NEW*` marks a gap found on 2026-12-01 that has no Work Item yet. Each one is added to its Phase and gets a Ticket.

| Feature | Backend | CMS | Storefront | Journey |
|---|---|---|---|---|
| F01 | done | P0-CAT-CMS-OPT, P1-CAT-CMS-ACC, P1-CAT-CMS-HO | — | — |
| F02 | P0-TST-BE-IMG | P0-CAT-CMS-PILOT, P1-CAT-CMS-ACC | — | — |
| F03 | P1-PRC-BE-55, P0-TST-BE-PRC | P0-CAT-CMS-PILOT | P1-CAT-SF (BR-PRC-03 check) | — |
| F04 | done | — | P1-CAT-SF | P1-E2E-J0 |
| F05 | P0-TST-BE-IDN, P0-IDN-BE-57 | P0-IDN-CMS-09, P2-IDN-CMS | — | P2-E2E-J7 |
| F06 | P1-IDN-BE-54, P0-TST-BE-IDN | — | P2-IDN-SF | — |
| F07 | P0-TST-BE-PRC | P0-VCH-CMS-10, P2-VCH-CMS | — | — |
| F08 | P0-TST-BE-CART, P0-CON-BE-CART | — | P2-CRT-SF | P2-E2E-J4 |
| F09 | P1-INV-BE | — | P2-CHK-SF | P2-E2E-J1, J2, J3 |
| F10 | P2-INV-BE (be-demo#65) | P2-INV-CMS-12, P2-INV-CMS | — | — |
| F11 | P2-ORD-BE-30 | — | P2-ORD-SF | P2-E2E-J7 |
| F12 | P2-ORD-BE-53 | P2-ORD-CMS-11, P2-ORD-CMS, P2-ORD-CMS-UI09 | — | P2-E2E-J5 |
| F13 | P3-PAY-BE | P3-PAY-CMS | P3-PAY-SF | P3-E2E-J6 |
| F14 | P3-SHP-BE, P3-ORD-BE | P3-SHP-CMS | P3-SHP-SF, P3-ORD-SF-04 | P3-E2E-J8 |
| F15 | P3-CNL-BE | — | P3-CNL-SF | — |
| F16 | P0-RET-BE, P4-RET-BE | P4-RET-CMS | P4-RET-SF-06 | P4-E2E-J9 |
| F17 | P4-NTF-BE | — | — | J1 email check |
| F18 | P4-CMP-BE | P4-CMP-CMS | P4-CMP-SF | — |
| F19 | P4-CMP-BE | P4-SET-CMS-14, P4-SET-CMS | — | — |
| F20 | NEW* P4-CUS-BE (Staff Customer list/detail API) | P4-CUS-CMS-13, P4-CUS-CMS | — | — |
| F21 | P4-CMP-BE | P4-SET-CMS-14, P4-RPT-CMS, P4-SET-CMS-UI12 | — | — |
| F22 | — | — | P4-CNT-SF | — |
| F23 | needs a user story and a Ticket | — | needs a Ticket | — |

## Foundations and the Features they unblock

A foundation is started only for the Features it names. The order is the order the Features need them.

| Foundation | Work Items | Unblocks | Why it is needed |
|---|---|---|---|
| **CMS typed boundary** | P0-FND-CMS-05, P0-FND-CMS-06 | every CMS Feature: F01, F02, F03, F05, F07, F10, F12, F19–F21 | Turns on `HasPaths`; until then no CMS call meets Feature Done condition 2 |
| CMS module restructure | cms#06/07–15 (one per module) | the Feature of that module | Is done in the Phase that integrates the module, so no screen moves twice |
| **Contract pin bump to v0.7.1** | P0-CON-CMS, P0-FND-SF-API | F01 (images, translations), F06, F08, F09, F10 | The endpoints those Features call exist only in v0.7.1 |
| **Full-stack E2E suite** | P0-E2E-WS | every Feature with a journey | Feature Done condition 3 has nowhere to run |
| **Storefront off MSW** | P0-FND-SF-API, P0-FND-SF-MOCK; then the Features P2-IDN-SF → P2-CRT-SF → P2-CHK-SF → P2-ORD-SF | F06, F08, F09, F11 | Old paths and the MSW session must go from the shipped code path |
| **Backend e2e for published endpoints** | P0-CI-BE, P0-TST-BE-CART, -PRC, -INV, -IDN, -CHK, -IMG | F02, F03, F05, F06, F07, F08 | Covers what is published but tested only by unit tests, or not tested at all: cart, Sale Price, Voucher CRUD, inventory adjust/count over HTTP, Google login, `/me`, addresses, roles, image presign. Also covers the old Phase 1 item "verify Cart/Quote/COD" |
| Backend boundary cleanup | be-demo#56 | **none named** | Moved to `wontfix` until after go-live (2026-12-01) |
| `users` table owner | P0-IDN-BE-57 | F05, F06 | Staff and Customer share one table |
| CMS Node 24 | P0-FND-CMS-NODE | every CMS Feature (CI parity) | Phase 0 (2026-12-01) |
| Storefront `/admin` guard removal | P0-FND-SF-33 | every Storefront Feature (dead code) | Phase 0 (2026-12-01) |
| CMS UI hardening | cms#01/01, 02, 08, 10, 11, 13 (P1); 09 (P2); 12 (P4); 14, 15 (P5) | the Feature of the screen | Visible change, so not a foundation by definition. Polish: does not gate Feature Done (decided 2026-12-01) |
| AWS staging / production | P3-DEP-BE, P5-DEP-* , P5-OPS-BE | Release Gates, J6/J8 on staging, load test | Not a Feature; tracked by the Release Gates |

## Not in any Feature

- **Wishlist (F23):** decided 2026-12-01: not hidden; its API is integrated later. It needs a user story, a Backend Ticket and a Phase before go-live, because after storefront#55 a production build shows it with no Backend.
- **Public stock availability:** the Backend has no availability on a Variant, only `availableQuantity` in a quote line. F04/F08 depend on the open "PDP availability UX" decision in [release gates](release-gates.md#open-decisions-to-resolve).
