# Phase 2 — Catalog to COD across repositories

**Goal:** complete real-API commerce from CMS catalog authoring through a Storefront COD order to Staff confirming it in the CMS.

```mermaid
flowchart LR
    BE["Backend: be-demo#30 + #53 → publish Contract Version"]
    CAT["Catalog workflow on published contract"]
    BUY["Storefront: Variant → Cart → Quote → COD → lookup"]
    OPS["CMS: Accounts / Voucher / Orders / Inventory"]
    E2E["J1–J5, J7"]
    G{"Catalog → COD passes?"}
    BE --> CAT --> BUY --> OPS --> E2E --> G
    G -- "No: fix owning repo" --> CAT
```

**Scope boundary:** a COD order in this Phase ends at ĐANG ĐÓNG GÓI. Handover to GHN, shipment flags and completion stay in [be-demo#33][be-33] in Phase 3, because that Ticket is blocked by be-demo#32 and #52. Admin Settings move to Phase 4 with their Backend API ([be-demo#36][be-36]).

## Work breakdown

| ID | Module | Repo | Work | Ticket | Carry-over | Feature |
|---|---|---|---|---|---|---|
| P2-ORD-BE-30 | Orders | Backend | Guest order lookup, Customer order history/detail and ownership | [be-demo#30][be-30] | yes | F11 |
| P2-CRT-BE-69 | Cart | Backend | Reading a guest cart extends it by 30 days (found by be-demo#59) | [be-demo#69][be-69] |  | F08 |
| P2-CRT-BE-70 | Cart | Backend | The cart refuses a Variant whose Product is not `ACTIVE` (found by be-demo#59) | [be-demo#70][be-70] |  | F08 |
| P2-CRT-BE-71 | Cart | Backend | An expired guest cart session gives a new empty cart, not 409 (found by be-demo#59) | [be-demo#71][be-71] |  | F08 |
| P2-CRT-BE-72 | Cart | Backend | A cart `itemId` that is not a UUID is 404 or 400, not 500 (found by be-demo#59) | [be-demo#72][be-72] |  | F08 |
| P2-INV-BE-73 | Inventory | Backend | Inventory `variantId`/`countId` that is not a UUID is 404 or 400, not 500 (found by be-demo#61) | [be-demo#73][be-73] |  | F10 |
| P2-IDN-BE-74 | Identity | Backend | A `/me` `addressId` that is not a UUID is 404 or 400, not 500 (found by be-demo#62) | [be-demo#74][be-74] |  | F06 |
| P2-ORD-BE-53 | Orders | Backend | Staff COD orders: list/detail, `allowedActions[]`, confirm to ĐANG ĐÓNG GÓI, cancel with reason, audit | [be-demo#53][be-53] |  | F12 |
| P2-AUD-BE-89 | Audit | Backend | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [be-demo#89][be-89] |  | F01, F02, F03, F07 |
| P2-CRT-BE-90 | Cart | Backend | Store a hash of the guest cart `sessionId`, not the raw value (found by be-demo#85) | [be-demo#90][be-90] |  | F08 |
| P2-ORD-BE-91 | Orders | Backend | A duplicate order number is generated again instead of failing the order (found by be-demo#85) | [be-demo#91][be-91] |  | F09 |
| P2-IDN-CMS | Identity | CMS | Verify login, session refresh and Staff/Admin permissions on the real API | [cms#07/02][cms-07-02] |  | F05 |
| P2-ORD-CMS-11 | Orders | CMS | Restructure: Orders | [cms#06/11][cms-06-11] | yes | F12 |
| P2-ORD-CMS | Orders | CMS | Orders list/detail/history on be-demo#53; render `allowedActions[]`; confirm and cancel COD with reason | [cms#07/03][cms-07-03] |  | F12 |
| P2-INV-CMS-12 | Inventory | CMS | Restructure: Inventory | [cms#06/12][cms-06-12] | yes | F10 |
| P2-INV-CMS | Inventory | CMS | Inventory list/filter, available quantity, adjustments and history on the real API | [cms#07/04][cms-07-04] |  | F10 |
| P2-IDN-SF | Identity | Storefront | Cut auth/session over from MSW to the real API (Customer, refresh, logout) | [storefront#50][sf-50] |  | F06 |
| P2-CRT-SF | Cart | Storefront | Server cart, Guest cookie, login merge, Add to Cart by Backend availability | [storefront#51][sf-51] |  | F08 |
| P2-CHK-SF | Checkout | Storefront | Quote, Voucher, consent/invoice data and idempotent COD placement | [storefront#52][sf-52] |  | F09 |
| P2-ORD-SF | Orders | Storefront | Customer order history/detail and Guest lookup | [storefront#53][sf-53] |  | F11 |
| P2-E2E-J1 | E2E | Workspace | J1: Guest cart → quote → COD (double submit) | J1 |  | F09 |
| P2-E2E-J2 | E2E | Workspace | J2: price or stock changes between quote and order | J2 |  | F09 |
| P2-E2E-J3 | E2E | Workspace | J3: order with a percentage Voucher | J3 |  | F09 |
| P2-E2E-J4 | E2E | Workspace | J4: Guest cart merges on login | J4 |  | F08 |
| P2-E2E-J5 | E2E | Workspace | J5: Staff confirms and packs; Staff cancels another with reason | J5 |  | F12 |
| P2-E2E-J7 | E2E | Workspace | J7: Buyer B opens A's order; Staff calls an Admin action | J7 |  | F05, F11 |
| P2-ORD-CMS-UI09 | Orders | CMS | UI hardening: Order detail reference | [cms#01/09][cms-01-09] | yes | F12 |
| P2-INV-BE | Inventory | Backend | Inventory list per Variant with filters, and the movement history API that cms#05/07 asks for (be-demo#51 only records movements) | [be-demo#65][be-65] |  | F10 |
| P2-VCH-CMS | Voucher | CMS | Accept Voucher management on the real API, every call-site typed | [cms#07/05][cms-07-05] |  | F07 |
| P2-OFR-BE-79 | Catalog | Backend | Garment type, Phom and the Gender rule on Products | [be-demo#79][be-79] |  | F24 |
| P2-OFR-BE-80 | Catalog | Backend | Ready-to-wear and Bespoke offerings, the publish rule, optional weight and colourless images (Breaking Change) | [be-demo#80][be-80] |  | F24, F25 |
| P2-OFR-BE-81 | Catalog | Backend | Fabrics, lapel and collar styles, each Bespoke Product's Fabric list | [be-demo#81][be-81] |  | F24, F25 |
| P2-OFR-BE-82 | Catalog | Backend | Size charts per garment type and Gender | [be-demo#82][be-82] |  | F24, F25 |
| P2-OFR-BE-83 | Catalog | Backend | Suits link a jacket, trousers and an optional waistcoat; the cart holds only Variants | [be-demo#83][be-83] |  | F24, F25 |
| P2-OFR-BE-84 | Catalog | Backend | Storefront listing, search and filters for offerings | [be-demo#84][be-84] |  | F25 |
| P2-OFR-CMS | Catalog | CMS | Product editor for garment type, Phom and offerings; Fabrics, lapel and collar styles, size charts and Suits | NEW |  | F24 |
| P2-OFR-SF | Catalog | Storefront | Listing and PDP for offerings, size chart, Suit with a size per item added as separate Variants | NEW |  | F25 |

## Backend checklist

- [ ] Deliver [be-demo#30][be-30]: Guest order lookup, Customer order history/detail and ownership.
- [ ] Deliver [be-demo#53][be-53]: order list/detail with filters and RBAC, `allowedActions[]`, Staff confirm to ĐANG ĐÓNG GÓI, Staff cancel with mandatory reason, audit of before/after values.
- [ ] Merge and publish the COD Contract Version following the [contract rule](../rules.md#contract).
- [ ] Fix any contract compatibility issue discovered by CMS/Storefront.
- [ ] Deliver be-demo#79–#84 (F24, F25); be-demo#80 publishes a Breaking Change Contract Version that CMS and Storefront upgrade to.

## CMS checklist

- [ ] Rerun the CMS items of the [catalog workflow checklist](phase-1.md#acceptance-checklist) on the published contract, including archive/unarchive.
- [ ] Restructure each module (cms#06 issues 09–12) before integrating it.
- [ ] Connect Inventory list/filter, available quantity, adjustments and history; show permission/validation errors.
- [ ] Connect Orders list/detail/history; render `allowedActions[]`; perform permitted COD actions with reason.
- [ ] Verify permissions, audit, contract typing and errors with real API calls.

## Storefront checklist

- [ ] Rerun the Storefront items of the [catalog workflow checklist](phase-1.md#acceptance-checklist) on the published contract.
- [ ] Connect Variant selection to server cart and use Backend availability; refresh/respond to changed price or stock.
- [ ] Connect Guest/Customer cart read/write, cookie, login merge, limits and multi-device behavior.
- [ ] Connect quote/Voucher/consent/invoice data and COD placement with idempotency.
- [ ] Connect Customer order history/detail and Guest lookup; verify ownership and expiry.
- [ ] Do not enable Buyer cancellation until be-demo#31 is released in Phase 3.

## Cross-repository E2E checklist

The journeys are defined in [critical journeys](../../../canonical/testing/critical-journeys.md). J1's order-email check starts only once be-demo#35 ships in Phase 4; until then J1 passes on the order, stock and idempotency checks.

- [ ] J1–J5 and J7 pass in the `e2e/` suite on real APIs, not MSW.
- [ ] Record failures against the owning repo and rerun after fix.

## Phase exit checklist

- [ ] Contract Version is published and consumers pin compatible versions.
- [ ] J1–J5 and J7 pass across all three repos, ending at ĐANG ĐÓNG GÓI.
- [ ] Cart merge, pricing, stock, idempotency, permissions and Guest ownership tests pass.
- [ ] Every Feature of this Phase is Feature Done ([features](../features.md)).
- [ ] Every Phase 3 Work Item has a Ticket.

[be-30]: ../../../../be-demo/docs/supporting/plan/tasks/todo/30-buyer-order-access/spec.md
[be-69]: ../../../../be-demo/docs/supporting/plan/tasks/todo/69-guest-cart-read-extends-ttl/spec.md
[be-70]: ../../../../be-demo/docs/supporting/plan/tasks/todo/70-cart-rejects-inactive-product/spec.md
[be-71]: ../../../../be-demo/docs/supporting/plan/tasks/todo/71-expired-guest-cart-session/spec.md
[be-72]: ../../../../be-demo/docs/supporting/plan/tasks/todo/72-cart-item-id-uuid/spec.md
[be-73]: ../../../../be-demo/docs/supporting/plan/tasks/todo/73-inventory-id-uuid/spec.md
[be-74]: ../../../../be-demo/docs/supporting/plan/tasks/todo/74-me-address-id-uuid/spec.md
[be-33]: ../../../../be-demo/docs/supporting/plan/tasks/todo/33-staff-order-operations/spec.md
[be-36]: ../../../../be-demo/docs/supporting/plan/tasks/todo/36-compliance-operations-reporting/spec.md
[be-53]: ../../../../be-demo/docs/supporting/plan/tasks/todo/53-staff-cod-order-operations/spec.md
[be-79]: ../../../../be-demo/docs/supporting/plan/tasks/todo/79-garment-type-fit-gender/spec.md
[be-80]: ../../../../be-demo/docs/supporting/plan/tasks/todo/80-product-offerings-publish-rule/spec.md
[be-81]: ../../../../be-demo/docs/supporting/plan/tasks/todo/81-fabrics-and-style-options/spec.md
[be-82]: ../../../../be-demo/docs/supporting/plan/tasks/todo/82-size-charts/spec.md
[be-83]: ../../../../be-demo/docs/supporting/plan/tasks/todo/83-suits/spec.md
[be-84]: ../../../../be-demo/docs/supporting/plan/tasks/todo/84-storefront-offering-listing/spec.md
[be-89]: ../../../../be-demo/docs/supporting/plan/tasks/todo/89-back-office-audit-logs/spec.md
[be-90]: ../../../../be-demo/docs/supporting/plan/tasks/todo/90-hash-guest-cart-session/spec.md
[be-91]: ../../../../be-demo/docs/supporting/plan/tasks/todo/91-retry-order-number-conflict/spec.md
[cms-06-09]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/09-accounts-roles.md
[cms-06-10]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/10-vouchers.md
[cms-06-11]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/11-orders.md
[cms-06-12]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/12-inventory.md
[cms-07-02]: ../../../../cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/02-identity-session.md
[cms-07-03]: ../../../../cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/03-cod-orders.md
[cms-07-04]: ../../../../cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/04-inventory.md
[sf-50]: ../../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/todo/50-auth-session-real-api/spec.md
[sf-51]: ../../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/todo/51-server-cart/spec.md
[sf-52]: ../../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/todo/52-cod-checkout-real-api/spec.md
[sf-53]: ../../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/todo/53-order-history-guest-lookup/spec.md
[be-57]: ../../../../be-demo/docs/supporting/plan/tasks/todo/57-users-table-ownership/spec.md
[cms-01-09]: ../../../../cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/09-order-detail-reference.md
[cms-07-05]: ../../../../cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/05-voucher-acceptance.md
[be-65]: ../../../../be-demo/docs/supporting/plan/tasks/todo/65-inventory-list-movement-history/spec.md
