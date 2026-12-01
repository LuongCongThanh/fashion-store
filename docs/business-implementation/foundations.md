# Foundations

Living. Each foundation and the [Features](features.md) it unblocks. What counts as a foundation, and why it is Phase 0: [definition of done](rules/definition-of-done.md#foundation). The Work Items and checklists are in [Phase 0](phases/phase-0.md).

## Foundation → Features

| Foundation | Work Items | Unblocks | Why it is needed |
|---|---|---|---|
| **CMS typed boundary** | P0-FND-CMS-05, P0-FND-CMS-06 | every CMS Feature: F01, F02, F03, F05, F07, F10, F12, F19–F21 | Turns on `HasPaths`; until then no CMS call meets Feature Done condition 2 |
| CMS module restructure | cms#06/07–10 in Phase 0; 11–15 before their module is integrated | the Feature of that module | A module is restructured once its API is published, so no screen moves twice |
| **Contract pin bump to the latest Contract Version** | P0-CON-CMS, P0-FND-SF-API | F01 (images, translations), F06, F08, F09, F10 | The endpoints those Features call exist from v0.7.1 on |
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
- **Public stock availability:** the Backend has no availability on a Variant, only `availableQuantity` in a quote line. F04/F08 depend on the open "PDP availability UX" decision in [decisions](decisions.md#open).
