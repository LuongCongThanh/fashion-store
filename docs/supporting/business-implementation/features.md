# Features

Living. The one list of [Features](../../../GLOSSARY.md) of the MVP and what each application has delivered for them, measured against [Feature Done](rules.md#feature-done). A Phase exit needs every Feature of that Phase to be Feature Done. Which Work Items deliver each Feature, per repository: [plan](plan.md) (from the Feature column of each Work breakdown). What they wait on: [foundations](phases/phase-0.md#foundations-and-the-features-they-unblock).

Columns per application: ✅ meets its part of Feature Done · 🟡 exists but misses a condition (named) · ❌ missing · — the application does not expose this Feature. Evidence is the review of 2026-12-01 ([review](../reports/2026-12-01-business-implementation-review.md)); update a cell only with new evidence.

Shared facts behind the cells (2026-12-01):

- The latest Contract Version is `openapi-v0.8.0` (no operation added over `openapi-v0.7.1`); CMS and Storefront still pin `openapi-v0.7.0`.
- **CMS:** `httpClient.ts` sets `HasPaths = false`, so no CMS call is checked against the contract. Every test runs on `axios-mock-adapter` or Playwright stubs. No CMS Feature can be ✅ until cms#06/06 is done.
- **Storefront:** only the catalog calls the real Backend. Everything else is MSW on old paths (`/api/orders/`, `/api/auth/*/`). Its e2e runs on a fixture harness, not the Backend.
- **Full stack:** no journey runs yet, because `e2e/` does not exist (workspace#01).

## Feature status

| ID | Feature | Phase | Backend | CMS | Storefront | Journey | Feature Done |
|---|---|---|---|---|---|---|---|
| F01 | Staff manages the Category tree, images and translations | 1 | ✅ API and thorough e2e | 🟡 typed endpoints (cms#141); images/translations from v0.7.1 not wired | — (read side is F04) | — | ❌ |
| F02 | Staff authors a Product: Variants, sizes/colours, images, `draft` → `active` → `archived` | 1 | 🟡 image flow e2e (be-demo#64); a second colour's primary image is 409 (be-demo#76) | 🟡 typed endpoints and endpoint tests (cms#140, #141); acceptance on the real API is cms#07/01 | — | — | ❌ |
| F03 | Staff schedules Sale Prices | 1 | ✅ e2e (be-demo#60); deadlock be-demo#55 open | 🟡 typed endpoint and tests (cms#140) | ✅ PDP and cards show `effectivePrice` (storefront#184) | — | ❌ |
| F04 | Shopper browses Home, Category, search and PDP | 1 | ✅ | — | 🟡 real API and typed, but tests use a fixture harness; storefront#49 todo | J0 ❌ | ❌ |
| F05 | Staff logs in, keeps the session, invites and manages shop manager accounts, locks Customers | 2 | 🟡 login and session e2e (be-demo#62); custom Roles and their e2e go with be-demo#94 | 🟡 typed endpoints (cms#139, #142); unsaved account name kept on refresh (cms#142) | — | J7 ❌ | ❌ |
| F06 | Customer registers by activation link, logs in (incl. Google), refreshes, logs out, edits profile, password and addresses | 2 | 🟡 e2e for Google, `/me`, addresses (be-demo#62); old sign-up flow replaced by be-demo#96 | — | ❌ MSW on old paths; no Google UI | — | ❌ |
| F07 | Staff manages Vouchers | 2 | ✅ Voucher CRUD e2e (be-demo#60) | 🟡 typed endpoint and tests (cms#143) | — (applied in F09) | — | ❌ |
| F08 | Shopper keeps a cart: Guest cookie, merge on login, availability | 2 | 🟡 e2e (be-demo#59); be-demo#69–72 open | — | ❌ local store + MSW | J4 ❌ | ❌ |
| F09 | Shopper gets a quote with a Voucher and places a COD order | 2 | 🟡 e2e incl. concurrency (be-demo#63, #204); stock movement be-demo#51 open | — | ❌ MSW; no Voucher input | J1, J2, J3 ❌ | ❌ |
| F10 | Staff sees stock, adjusts, counts and reads the movement history | 2 | ❌ no list or movement-history endpoint; HTTP e2e (be-demo#61), be-demo#73 open | ❌ calls `/inventory/...` that does not exist | — | — | ❌ |
| F11 | Buyer sees own orders; Guest looks an order up | 2 | ❌ be-demo#30 | — | ❌ MSW | J7 ❌ | ❌ |
| F12 | Staff confirms a COD order to ĐANG ĐÓNG GÓI or cancels it with a reason | 2 | ❌ be-demo#53 | ❌ calls `/orders` that does not exist; no actions | — | J5 ❌ | ❌ |
| F13 | Buyer pays online (VNPay/MoMo), retries, Backend reconciles | 3 | ❌ be-demo#29: gateways, no controller | ❌ display only | ❌ | J6 ❌ | ❌ |
| F14 | GHN shipment, Staff handover, tracking, completion | 3 | ❌ be-demo#32, #33 | ❌ display only | ❌ | J8 ❌ | ❌ |
| F15 | Buyer cancels an order | 3 | ❌ be-demo#31 | — | ❌ MSW | — | ❌ |
| F16 | Staff records a return per line and refunds | 4 | ❌ be-demo#52, #34 | ❌ | ❌ MSW, whole-order model (storefront#06) | J9 ❌ | ❌ |
| F17 | Transactional email | 4 | ❌ be-demo#35 | — | — | J1 email ❌ | ❌ |
| F18 | Consent, erasure, PII access audit | 4 | ❌ be-demo#36 | ❌ | ❌ | — | ❌ |
| F19 | Admin operating settings | 4 | ❌ be-demo#36 | ❌ calls `/settings/store` that does not exist | — | — | ❌ |
| F20 | Staff views Customers | 2 | ❌ list and detail API is be-demo#101 | ❌ calls `/customers` that does not exist; cms#16 moves it to the real API | — | — | ❌ |
| F21 | Revenue report, export and dashboard (US-1003, P2) | 4 | ❌ be-demo#36 | ❌ `/dashboard/*` does not exist | — | — | ❌ |
| F22 | Approved legal and policy pages (no API) | 4 | — | — | ❌ | — | ❌ |
| F23 | Customer keeps a wishlist | not assigned | ❌ no story, no endpoint | — | 🟡 UI on MSW | — | ❌ |
| F24 | Staff authors Products with Ready-to-wear and Bespoke offerings, garment type and Phom, Fabrics, lapel and collar styles, size charts and Suits | 2 | ❌ be-demo#79–#83 | ❌ no Ticket | — | — | ❌ |
| F25 | Shopper sees Ready-to-wear and Bespoke offerings (Price from, options), size charts, and buys a Suit as separate Variants | 2 | ❌ be-demo#80, #81, #83, #84 | — | ❌ no Ticket | — | ❌ |

**0 of 23 Features are Feature Done.** F04 and F01 are closest.
