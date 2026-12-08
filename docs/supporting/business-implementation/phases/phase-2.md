# Phase 2 — Catalog to COD across the workspace

**Goal:** complete real-API commerce from CMS catalog authoring through a Storefront COD order to Staff confirming it in the CMS.

```mermaid
flowchart LR
    BE["Backend: be-demo#30 + #53 → API Contract"]
    CAT["Catalog workflow with shared API Contract types"]
    BUY["Storefront: Variant → Cart → Quote → COD → lookup"]
    OPS["CMS: Accounts / Voucher / Orders / Inventory"]
    E2E["J1–J5, J7"]
    G{"Catalog → COD passes?"}
    BE --> CAT --> BUY --> OPS --> E2E --> G
    G -- "No: fix owning app" --> CAT
```

**Scope boundary:** a COD order in this Phase ends at ĐANG ĐÓNG GÓI. Handover to GHN, shipment flags and completion stay in [workspace#32][be-33] in Phase 3, because that Ticket is blocked by be-demo#32 and #52. Admin Settings move to Phase 4 with their Backend API ([workspace#35][be-36]).

## Work breakdown

| ID              | Module    | Repo       | Work                                                                                                                                                | Ticket                    | Carry-over | Feature            |
| --------------- | --------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ---------- | ------------------ |
| P2-ORD-BE-30    | Orders    | Backend    | Guest order lookup, Customer order history/detail and ownership                                                                                     | [workspace#29][be-30]     | yes        | F11                |
| P2-CRT-BE-69    | Cart      | Backend    | Reading a guest cart extends it by 30 days (found by be-demo#59)                                                                                    | [workspace#41][be-69]     |            | F08                |
| P2-CRT-BE-70    | Cart      | Backend    | The cart refuses a Variant whose Product is not `ACTIVE` (found by be-demo#59)                                                                      | [workspace#42][be-70]     |            | F08                |
| P2-CRT-BE-71    | Cart      | Backend    | An expired guest cart session gives a new empty cart, not 409 (found by be-demo#59)                                                                 | [workspace#43][be-71]     |            | F08                |
| P2-CRT-BE-72    | Cart      | Backend    | A cart `itemId` that is not a UUID is 404 or 400, not 500 (found by be-demo#59)                                                                     | [workspace#44][be-72]     |            | F08                |
| P2-INV-BE-73    | Inventory | Backend    | Inventory `variantId`/`countId` that is not a UUID is 404 or 400, not 500 (found by be-demo#61)                                                     | [workspace#45][be-73]     |            | F10                |
| P2-IDN-BE-74    | Identity  | Backend    | A `/me` `addressId` that is not a UUID is 404 or 400, not 500 (found by be-demo#62)                                                                 | [workspace#46][be-74]     |            | F06                |
| P2-IDN-BE-94    | Identity  | Backend    | Two fixed Roles: Permissions follow the account type; drop the custom role routes and tables (Breaking Change)                                      | [workspace#61][be-94]     |            | F05                |
| P2-IDN-BE-95    | Identity  | Backend    | Drop login lockout and its columns                                                                                                                  | [workspace#62][be-95]     |            | F05, F06           |
| P2-IDN-BE-96    | Identity  | Backend    | Activation link, one `set-password` endpoint, sign-up consent, no email enumeration (Breaking Change)                                               | [workspace#63][be-96]     |            | F05, F06           |
| P2-IDN-BE-97    | Identity  | Backend    | Invite Staff by email; resend, change email, disable and enable (Breaking Change)                                                                   | [workspace#64][be-97]     |            | F05                |
| P2-IDN-BE-98    | Identity  | Backend    | Google login asks for consent and activates a pending Customer (Breaking Change)                                                                    | [workspace#65][be-98]     |            | F06                |
| P2-IDN-BE-99    | Identity  | Backend    | `X-Client-Surface` header on login and Google login (Breaking Change)                                                                               | [workspace#66][be-99]     |            | F05, F06           |
| P2-IDN-BE-100   | Identity  | Backend    | `/me` for every account type and `PUT /me/password` (Breaking Change)                                                                               | [workspace#67][be-100]    |            | F05, F06           |
| P2-IDN-BE-101   | Identity  | Backend    | Back office views Customers and locks or unlocks them with a reason                                                                                 | [workspace#68][be-101]    |            | F05, F20           |
| P2-ORD-BE-53    | Orders    | Backend    | Staff COD orders: list/detail, `allowedActions[]`, confirm to ĐANG ĐÓNG GÓI, cancel with reason, audit                                              | [workspace#37][be-53]     |            | F12                |
| P2-AUD-BE-89    | Audit     | Backend    | Audit log for every back-office write: Catalog, Voucher, Sale Price; Inventory movements already count as its audit (ADR 0005; found by be-demo#85) | [workspace#57][be-89]     |            | F01, F02, F03, F07 |
| P2-CRT-BE-90    | Cart      | Backend    | Store a hash of the guest cart `sessionId`, not the raw value (found by be-demo#85)                                                                 | [workspace#58][be-90]     |            | F08                |
| P2-ORD-BE-91    | Orders    | Backend    | A duplicate order number is generated again instead of failing the order (found by be-demo#85)                                                      | [workspace#59][be-91]     |            | F09                |
| P2-IDN-CMS-12   | Identity  | CMS        | Remove the Role screens; show the two fixed Roles                                                                                                   | [workspace#87][cms-12]    |            | F05                |
| P2-IDN-CMS-13   | Identity  | CMS        | One `set-password` page for an Invitation and a reset link                                                                                          | [workspace#88][cms-13]    |            | F05                |
| P2-IDN-CMS-14   | Identity  | CMS        | Invite Staff by email; Invitation status, resend, change email                                                                                      | [workspace#89][cms-14]    |            | F05                |
| P2-IDN-CMS-15   | Identity  | CMS        | `X-Client-Surface: backoffice`, `/me`, profile and change password                                                                                  | [workspace#90][cms-15]    |            | F05                |
| P2-IDN-CMS-16   | Identity  | CMS        | Customers list and detail on the real API; lock and unlock with a reason                                                                            | [workspace#91][cms-16]    |            | F05, F20           |
| P2-IDN-CMS      | Identity  | CMS        | Accept login, session, Invitations and the two fixed Roles on the real API (after cms#12–15)                                                        | [workspace#81][cms-07-02] |            | F05                |
| P2-ORD-CMS-11   | Orders    | CMS        | Restructure: Orders                                                                                                                                 | [cms#06/11][cms-06-11]    | yes        | F12                |
| P2-ORD-CMS      | Orders    | CMS        | Orders list/detail/history on be-demo#53; render `allowedActions[]`; confirm and cancel COD with reason                                             | [workspace#82][cms-07-03] |            | F12                |
| P2-INV-CMS-12   | Inventory | CMS        | Restructure: Inventory                                                                                                                              | [cms#06/12][cms-06-12]    | yes        | F10                |
| P2-INV-CMS      | Inventory | CMS        | Inventory list/filter, available quantity, adjustments and history on the real API                                                                  | [workspace#83][cms-07-04] |            | F10                |
| P2-IDN-SF       | Identity  | Storefront | Session, Google login with consent and `/me` on the real API (Customer, refresh, logout)                                                            | [workspace#94][sf-50]     |            | F06                |
| P2-IDN-SF-81    | Identity  | Storefront | Sign-up by activation link, one `set-password` page, forgot password on the real API                                                                | [workspace#109][sf-81]    |            | F06                |
| P2-IDN-SF-82    | Identity  | Storefront | Change password from the account page                                                                                                               | [workspace#110][sf-82]    |            | F06                |
| P2-CRT-SF       | Cart      | Storefront | Server cart, Guest cookie, login merge, Add to Cart by Backend availability                                                                         | [workspace#95][sf-51]     |            | F08                |
| P2-CHK-SF       | Checkout  | Storefront | Quote, Voucher, consent/invoice data and idempotent COD placement                                                                                   | [workspace#96][sf-52]     |            | F09                |
| P2-ORD-SF       | Orders    | Storefront | Customer order history/detail and Guest lookup                                                                                                      | [workspace#97][sf-53]     |            | F11                |
| P2-E2E-J1       | E2E       | Workspace  | J1: Guest cart → quote → COD (double submit)                                                                                                        | J1                        |            | F09                |
| P2-E2E-J2       | E2E       | Workspace  | J2: price or stock changes between quote and order                                                                                                  | J2                        |            | F09                |
| P2-E2E-J3       | E2E       | Workspace  | J3: order with a percentage Voucher                                                                                                                 | J3                        |            | F09                |
| P2-E2E-J4       | E2E       | Workspace  | J4: Guest cart merges on login                                                                                                                      | J4                        |            | F08                |
| P2-E2E-J5       | E2E       | Workspace  | J5: Staff confirms and packs; Staff cancels another with reason                                                                                     | J5                        |            | F12                |
| P2-E2E-J7       | E2E       | Workspace  | J7: Buyer B opens A's order; Staff calls an Admin action                                                                                            | J7                        |            | F05, F11           |
| P2-ORD-CMS-UI09 | Orders    | CMS        | UI hardening: Order detail reference                                                                                                                | [workspace#72][cms-01-09] | yes        | F12                |
| P2-INV-BE       | Inventory | Backend    | Inventory list per Variant with filters, and the movement history API that cms#05/07 asks for (be-demo#51 only records movements)                   | [workspace#40][be-65]     |            | F10                |
| P2-VCH-CMS      | Voucher   | CMS        | Accept Voucher management on the real API, every call-site typed                                                                                    | [workspace#84][cms-07-05] |            | F07                |
| P2-MVP-CMS      | Release   | CMS        | MVP API integration parent Ticket (cms#07): closes when workspace#80–84 are done                                                                    | [workspace#79][ws-79]     |            | —                  |
| P2-OFR-BE-79    | Catalog   | Backend    | Garment type, Phom and the Gender rule on Products                                                                                                  | [workspace#48][be-79]     |            | F24                |
| P2-OFR-BE-80    | Catalog   | Backend    | Ready-to-wear and Bespoke offerings, the publish rule, optional weight and colourless images (Breaking Change)                                      | [workspace#49][be-80]     |            | F24, F25           |
| P2-OFR-BE-81    | Catalog   | Backend    | Fabrics, lapel and collar styles, each Bespoke Product's Fabric list                                                                                | [workspace#50][be-81]     |            | F24, F25           |
| P2-OFR-BE-82    | Catalog   | Backend    | Size charts per garment type and Gender                                                                                                             | [workspace#51][be-82]     |            | F24, F25           |
| P2-OFR-BE-83    | Catalog   | Backend    | Suits link a jacket, trousers and an optional waistcoat; the cart holds only Variants                                                               | [workspace#52][be-83]     |            | F24, F25           |
| P2-OFR-BE-84    | Catalog   | Backend    | Storefront listing, search and filters for offerings                                                                                                | [workspace#53][be-84]     |            | F25                |
| P2-OFR-CMS      | Catalog   | CMS        | Product editor for garment type, Phom and offerings; Fabrics, lapel and collar styles, size charts and Suits                                        | NEW                       |            | F24                |
| P2-OFR-SF       | Catalog   | Storefront | Listing and PDP for offerings, size chart, Suit with a size per item added as separate Variants                                                     | NEW                       |            | F25                |

## Backend checklist

- [ ] Deliver [workspace#29][be-30]: Guest order lookup, Customer order history/detail and ownership.
- [ ] Deliver [workspace#37][be-53]: order list/detail with filters and RBAC, `allowedActions[]`, Staff confirm to ĐANG ĐÓNG GÓI, Staff cancel with mandatory reason, audit of before/after values.
- [ ] Update Backend OpenAPI and shared API Contract types for COD; update affected consumers in the same PR.
- [ ] Fix any API Contract compatibility issue discovered by CMS/Storefront.
- [ ] Deliver be-demo#79–#84 (F24, F25); update CMS and Storefront in the same PR for any Breaking Change.
- [ ] Deliver be-demo#94–#101 (identity per be-demo ADR 0022) before the CMS and Storefront identity Work Items start.

## CMS checklist

- [ ] Rerun the CMS items of the [catalog workflow checklist](phase-1.md#acceptance-checklist) with the shared API Contract types, including archive/unarchive.
- [ ] Restructure each module (cms#06 issues 09–12) before integrating it.
- [ ] Connect Inventory list/filter, available quantity, adjustments and history; show permission/validation errors.
- [ ] Connect Orders list/detail/history; render `allowedActions[]`; perform permitted COD actions with reason.
- [ ] Remove the Role screens, invite Staff by email, add the `set-password` page, the profile and the Customers screens (cms#12–16).
- [ ] Verify permissions, audit, contract typing and errors with real API calls.

## Storefront checklist

- [ ] Rerun the Storefront items of the [catalog workflow checklist](phase-1.md#acceptance-checklist) with the shared API Contract types.
- [ ] Connect session, Google login with consent, sign-up by activation link and change password (storefront#50, #81, #82).
- [ ] Connect Variant selection to server cart and use Backend availability; refresh/respond to changed price or stock.
- [ ] Connect Guest/Customer cart read/write, cookie, login merge, limits and multi-device behavior.
- [ ] Connect quote/Voucher/consent/invoice data and COD placement with idempotency.
- [ ] Connect Customer order history/detail and Guest lookup; verify ownership and expiry.
- [ ] Do not enable Buyer cancellation until be-demo#31 is released in Phase 3.

## Full-stack E2E checklist

The journeys are defined in [critical journeys](../../../canonical/testing/critical-journeys.md). J1's order-email check starts only once be-demo#35 ships in Phase 4; until then J1 passes on the order, stock and idempotency checks.

- [ ] J1–J5 and J7 pass in the `e2e/` suite on real APIs, not MSW.
- [ ] Record failures against the owning application and rerun after fix.

## Phase exit checklist

- [ ] Backend OpenAPI, generated shared types and affected CMS/Storefront consumers are compatible in the workspace.
- [ ] J1–J5 and J7 pass across the workspace, ending at ĐANG ĐÓNG GÓI.
- [ ] Cart merge, pricing, stock, idempotency, permissions and Guest ownership tests pass.
- [ ] Every Feature of this Phase is Feature Done ([features](../features.md)).
- [ ] Every Phase 3 Work Item has a Ticket.

[be-30]: ../../plan/tasks/todo/29-buyer-order-access.md
[be-69]: ../../plan/tasks/todo/41-guest-cart-read-extends-ttl.md
[be-70]: ../../plan/tasks/todo/42-cart-rejects-inactive-product.md
[be-71]: ../../plan/tasks/todo/43-expired-guest-cart-session.md
[be-72]: ../../plan/tasks/todo/44-cart-item-id-uuid.md
[be-73]: ../../plan/tasks/todo/45-inventory-id-uuid.md
[be-74]: ../../plan/tasks/todo/46-me-address-id-uuid.md
[be-33]: ../../plan/tasks/todo/32-staff-order-operations.md
[be-36]: ../../plan/tasks/todo/35-compliance-operations-reporting.md
[be-53]: ../../plan/tasks/todo/37-staff-cod-order-operations.md
[be-79]: ../../plan/tasks/todo/48-garment-type-fit-gender.md
[be-80]: ../../plan/tasks/todo/49-product-offerings-publish-rule.md
[be-81]: ../../plan/tasks/todo/50-fabrics-and-style-options.md
[be-82]: ../../plan/tasks/todo/51-size-charts.md
[be-83]: ../../plan/tasks/todo/52-suits.md
[be-84]: ../../plan/tasks/todo/53-storefront-offering-listing.md
[be-89]: ../../plan/tasks/todo/57-back-office-audit-logs.md
[be-90]: ../../plan/tasks/todo/58-hash-guest-cart-session.md
[be-91]: ../../plan/tasks/todo/59-retry-order-number-conflict.md
[cms-06-09]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/09-accounts-roles.md
[cms-06-10]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/10-vouchers.md
[cms-06-11]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/11-orders.md
[cms-06-12]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/12-inventory.md
[cms-07-02]: ../../plan/tasks/todo/81-identity-session.md
[cms-07-03]: ../../plan/tasks/todo/82-cod-orders.md
[cms-07-04]: ../../plan/tasks/todo/83-inventory.md
[ws-79]: ../../plan/tasks/todo/79-mvp-api-integration.md
[sf-50]: ../../plan/tasks/todo/94-auth-session-real-api.md
[sf-51]: ../../plan/tasks/todo/95-server-cart.md
[sf-52]: ../../plan/tasks/todo/96-cod-checkout-real-api.md
[sf-53]: ../../plan/tasks/todo/97-order-history-guest-lookup.md
[be-94]: ../../plan/tasks/todo/61-two-fixed-roles.md
[be-95]: ../../plan/tasks/todo/62-drop-login-lockout.md
[be-96]: ../../plan/tasks/todo/63-link-activation-and-set-password.md
[be-97]: ../../plan/tasks/todo/64-staff-invitations.md
[be-98]: ../../plan/tasks/todo/65-google-login-links-pending-account.md
[be-99]: ../../plan/tasks/todo/66-client-surface-header.md
[be-100]: ../../plan/tasks/todo/67-me-for-every-account.md
[be-101]: ../../plan/tasks/todo/68-back-office-customers.md
[cms-12]: ../../plan/tasks/todo/87-remove-role-screens.md
[cms-13]: ../../plan/tasks/todo/88-set-password-page.md
[cms-14]: ../../plan/tasks/todo/89-cms-staff-invitations.md
[cms-15]: ../../plan/tasks/todo/90-login-surface-and-profile.md
[cms-16]: ../../plan/tasks/todo/91-customers-view-and-lock.md
[sf-81]: ../../plan/tasks/todo/109-register-activation-link.md
[sf-82]: ../../plan/tasks/todo/110-change-password.md
[be-57]: ../../plan/tasks/todo/39-users-table-ownership.md
[cms-01-09]: ../../plan/tasks/todo/72-order-detail-reference.md
[cms-07-05]: ../../plan/tasks/todo/84-voucher-acceptance.md
[be-65]: ../../plan/tasks/todo/40-inventory-list-movement-history.md
