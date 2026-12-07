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
| P2-IDN-BE-94 | Identity | Backend | Two fixed Roles: Permissions follow the account type; drop the custom role routes and tables (Breaking Change) | [be-demo#94][be-94] |  | F05 |
| P2-IDN-BE-95 | Identity | Backend | Drop login lockout and its columns | [be-demo#95][be-95] |  | F05, F06 |
| P2-IDN-BE-96 | Identity | Backend | Activation link, one `set-password` endpoint, sign-up consent, no email enumeration (Breaking Change) | [be-demo#96][be-96] |  | F05, F06 |
| P2-IDN-BE-97 | Identity | Backend | Invite Staff by email; resend, change email, disable and enable (Breaking Change) | [be-demo#97][be-97] |  | F05 |
| P2-IDN-BE-98 | Identity | Backend | Google login asks for consent and activates a pending Customer (Breaking Change) | [be-demo#98][be-98] |  | F06 |
| P2-IDN-BE-99 | Identity | Backend | `X-Client-Surface` header on login and Google login (Breaking Change) | [be-demo#99][be-99] |  | F05, F06 |
| P2-IDN-BE-100 | Identity | Backend | `/me` for every account type and `PUT /me/password` (Breaking Change) | [be-demo#100][be-100] |  | F05, F06 |
| P2-IDN-BE-101 | Identity | Backend | Back office views Customers and locks or unlocks them with a reason | [be-demo#101][be-101] |  | F05, F20 |
| P2-ORD-BE-53 | Orders | Backend | Staff COD orders: list/detail, `allowedActions[]`, confirm to ĐANG ĐÓNG GÓI, cancel with reason, audit | [be-demo#53][be-53] |  | F12 |
| P2-AUD-BE-89 | Audit | Backend | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [be-demo#89][be-89] |  | F01, F02, F03, F07 |
| P2-CRT-BE-90 | Cart | Backend | Store a hash of the guest cart `sessionId`, not the raw value (found by be-demo#85) | [be-demo#90][be-90] |  | F08 |
| P2-ORD-BE-91 | Orders | Backend | A duplicate order number is generated again instead of failing the order (found by be-demo#85) | [be-demo#91][be-91] |  | F09 |
| P2-IDN-CMS-12 | Identity | CMS | Remove the Role screens; show the two fixed Roles | [cms#12][cms-12] |  | F05 |
| P2-IDN-CMS-13 | Identity | CMS | One `set-password` page for an Invitation and a reset link | [cms#13][cms-13] |  | F05 |
| P2-IDN-CMS-14 | Identity | CMS | Invite Staff by email; Invitation status, resend, change email | [cms#14][cms-14] |  | F05 |
| P2-IDN-CMS-15 | Identity | CMS | `X-Client-Surface: backoffice`, `/me`, profile and change password | [cms#15][cms-15] |  | F05 |
| P2-IDN-CMS-16 | Identity | CMS | Customers list and detail on the real API; lock and unlock with a reason | [cms#16][cms-16] |  | F05, F20 |
| P2-IDN-CMS | Identity | CMS | Accept login, session, Invitations and the two fixed Roles on the real API (after cms#12–15) | [cms#07/02][cms-07-02] |  | F05 |
| P2-ORD-CMS-11 | Orders | CMS | Restructure: Orders | [cms#06/11][cms-06-11] | yes | F12 |
| P2-ORD-CMS | Orders | CMS | Orders list/detail/history on be-demo#53; render `allowedActions[]`; confirm and cancel COD with reason | [cms#07/03][cms-07-03] |  | F12 |
| P2-INV-CMS-12 | Inventory | CMS | Restructure: Inventory | [cms#06/12][cms-06-12] | yes | F10 |
| P2-INV-CMS | Inventory | CMS | Inventory list/filter, available quantity, adjustments and history on the real API | [cms#07/04][cms-07-04] |  | F10 |
| P2-IDN-SF | Identity | Storefront | Session, Google login with consent and `/me` on the real API (Customer, refresh, logout) | [storefront#50][sf-50] |  | F06 |
| P2-IDN-SF-81 | Identity | Storefront | Sign-up by activation link, one `set-password` page, forgot password on the real API | [storefront#81][sf-81] |  | F06 |
| P2-IDN-SF-82 | Identity | Storefront | Change password from the account page | [storefront#82][sf-82] |  | F06 |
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
- [ ] Deliver be-demo#94–#101 (identity per be-demo ADR 0022) before the CMS and Storefront identity Work Items start.

## CMS checklist

- [ ] Rerun the CMS items of the [catalog workflow checklist](phase-1.md#acceptance-checklist) on the published contract, including archive/unarchive.
- [ ] Restructure each module (cms#06 issues 09–12) before integrating it.
- [ ] Connect Inventory list/filter, available quantity, adjustments and history; show permission/validation errors.
- [ ] Connect Orders list/detail/history; render `allowedActions[]`; perform permitted COD actions with reason.
- [ ] Remove the Role screens, invite Staff by email, add the `set-password` page, the profile and the Customers screens (cms#12–16).
- [ ] Verify permissions, audit, contract typing and errors with real API calls.

## Storefront checklist

- [ ] Rerun the Storefront items of the [catalog workflow checklist](phase-1.md#acceptance-checklist) on the published contract.
- [ ] Connect session, Google login with consent, sign-up by activation link and change password (storefront#50, #81, #82).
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

[be-30]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/30-buyer-order-access/spec.md
[be-69]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/69-guest-cart-read-extends-ttl/spec.md
[be-70]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/70-cart-rejects-inactive-product/spec.md
[be-71]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/71-expired-guest-cart-session/spec.md
[be-72]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/72-cart-item-id-uuid/spec.md
[be-73]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/73-inventory-id-uuid/spec.md
[be-74]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/74-me-address-id-uuid/spec.md
[be-33]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/33-staff-order-operations/spec.md
[be-36]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/36-compliance-operations-reporting/spec.md
[be-53]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/53-staff-cod-order-operations/spec.md
[be-79]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/79-garment-type-fit-gender/spec.md
[be-80]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/80-product-offerings-publish-rule/spec.md
[be-81]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/81-fabrics-and-style-options/spec.md
[be-82]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/82-size-charts/spec.md
[be-83]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/83-suits/spec.md
[be-84]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/84-storefront-offering-listing/spec.md
[be-89]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/89-back-office-audit-logs/spec.md
[be-90]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/90-hash-guest-cart-session/spec.md
[be-91]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/91-retry-order-number-conflict/spec.md
[cms-06-09]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/09-accounts-roles.md
[cms-06-10]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/10-vouchers.md
[cms-06-11]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/11-orders.md
[cms-06-12]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/12-inventory.md
[cms-07-02]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/02-identity-session.md
[cms-07-03]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/03-cod-orders.md
[cms-07-04]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/04-inventory.md
[sf-50]: ../../../../apps/storefront/docs/supporting/plan/tasks/todo/50-auth-session-real-api/spec.md
[sf-51]: ../../../../apps/storefront/docs/supporting/plan/tasks/todo/51-server-cart/spec.md
[sf-52]: ../../../../apps/storefront/docs/supporting/plan/tasks/todo/52-cod-checkout-real-api/spec.md
[sf-53]: ../../../../apps/storefront/docs/supporting/plan/tasks/todo/53-order-history-guest-lookup/spec.md
[be-94]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/94-two-fixed-roles.md
[be-95]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/95-drop-login-lockout.md
[be-96]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/96-link-activation-and-set-password.md
[be-97]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/97-staff-invitations.md
[be-98]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/98-google-login-links-pending-account.md
[be-99]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/99-client-surface-header.md
[be-100]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/100-me-for-every-account.md
[be-101]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/101-back-office-customers.md
[cms-12]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/12-remove-role-screens.md
[cms-13]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/13-set-password-page.md
[cms-14]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/14-staff-invitations.md
[cms-15]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/15-login-surface-and-profile.md
[cms-16]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/16-customers-view-and-lock.md
[sf-81]: ../../../../apps/storefront/docs/supporting/plan/tasks/todo/81-register-activation-link.md
[sf-82]: ../../../../apps/storefront/docs/supporting/plan/tasks/todo/82-change-password.md
[be-57]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/57-users-table-ownership/spec.md
[cms-01-09]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/09-order-detail-reference.md
[cms-07-05]: ../../../../apps/cms/docs/supporting/plan/tasks/todo/07-mvp-api-integration/issues/05-voucher-acceptance.md
[be-65]: ../../../../apps/backend/docs/supporting/plan/tasks/todo/65-inventory-list-movement-history/spec.md
