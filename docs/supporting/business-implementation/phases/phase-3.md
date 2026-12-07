# Phase 3 — Online payment and GHN

**Goal:** complete payment/shipping integrations, expose authoritative states/actions to consumers, and stand up a minimal AWS staging environment.

```mermaid
flowchart LR
    PAY["be-demo#29: payment/IPN"]
    CANCEL["be-demo#31: cancellation"]
    GHN["be-demo#32: shipment"]
    STAFF["be-demo#33: handover, flags, completion"]
    CMS["CMS: payment/shipping operations"]
    SF["Storefront: payment/tracking/cancel"]
    G{"Retries, callbacks and exceptions pass?"}
    PAY --> CANCEL --> SF
    PAY --> GHN --> STAFF --> CMS
    GHN --> SF
    PAY --> CMS
    CMS --> G
    SF --> G
```

The arrows follow each Ticket's `blocked-by`; be-demo#33 also needs be-demo#52 from Phase 0.

## Work breakdown

Rolling plan: rows marked `NEW` get a Ticket in the owning application before Phase 3 starts (a Phase 2 exit item).

| ID            | Module    | Repo       | Work                                                                                                                       | Ticket                 | Carry-over | Feature |
| ------------- | --------- | ---------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ---------- | ------- |
| P3-PAY-BE     | Payment   | Backend    | VNPay/MoMo attempts, retries, authenticated IPN, reconciliation                                                            | [workspace#26][be-29]  | yes        | F13     |
| P3-PAY-BE-CHK | Payment   | Backend    | Online checkout, stock hold and confirmation by IPN (part 02 of be-demo#29)                                                | [workspace#27][ws-27]  |            | F13     |
| P3-PAY-BE-REC | Payment   | Backend    | Reconciliation and expiry of orders awaiting payment (part 03 of be-demo#29)                                               | [workspace#28][ws-28]  |            | F13     |
| P3-INV-BE-88  | Inventory | Backend    | Reservation rows (`inventory_reservations`) per ADR 0003; drop the `reserved_quantity` counter (before be-demo#29 part 02) | [workspace#56][be-88]  |            | F13     |
| P3-CNL-BE     | Orders    | Backend    | Buyer cancellation by COD/online state, restore stock/Voucher                                                              | [workspace#30][be-31]  | yes        | F15     |
| P3-SHP-BE     | Shipping  | Backend    | Idempotent GHN shipment, webhook/polling, fallback fee                                                                     | [workspace#31][be-32]  | yes        | F14     |
| P3-ORD-BE     | Orders    | Backend    | Staff handover, shipment flags, completion after 7 days                                                                    | [workspace#32][be-33]  | yes        | F14     |
| P3-DEP-BE     | Deploy    | Backend    | Minimal AWS staging (API, PostgreSQL, Redis, mail) for E2E and later load tests                                            | NEW                    |            | —       |
| P3-PAY-CMS    | Payment   | CMS        | Payment/COD details and reconciliation state                                                                               | NEW                    |            | F13     |
| P3-SHP-CMS    | Shipping  | CMS        | Handover, shipment/tracking and exception flags                                                                            | NEW                    |            | F14     |
| P3-PAY-SF     | Payment   | Storefront | VNPay/MoMo create/return UX; read payment state from Backend                                                               | NEW                    |            | F13     |
| P3-SHP-SF     | Shipping  | Storefront | Shipping fee, tracking and order status                                                                                    | NEW                    |            | F14     |
| P3-CNL-SF     | Orders    | Storefront | Buyer cancellation through Backend `allowedActions[]`                                                                      | NEW                    |            | F15     |
| P3-ORD-SF-04  | Orders    | Storefront | Order status badge by locale                                                                                               | [storefront#04][sf-04] | yes        | F14     |
| P3-E2E-J6     | E2E       | Workspace  | J6: VNPay fails → retry with MoMo → duplicate IPN                                                                          | J6                     |            | F13     |
| P3-E2E-J8     | E2E       | Workspace  | J8: Staff handover → GHN stub → delivered                                                                                  | J8                     |            | F14     |

## Backend checklist

- [ ] Complete VNPay/MoMo attempts, retries, authenticated IPN and reconciliation ([workspace#26][be-29]).
- [ ] Test duplicate, mismatched amount, expiry, provider timeout and late payment; Return URL alone never marks paid.
- [ ] Implement Buyer cancellation [workspace#30][be-31] by COD/online state; restore stock/Voucher and record refund obligation correctly.
- [ ] Implement idempotent GHN shipment [workspace#31][be-32]; handle unknown timeout, webhook/polling, invalid order, retries and fallback fee.
- [ ] Implement the rest of Staff operations [workspace#32][be-33]: handover, shipment exceptions/flags, completion after 7 days, and audit.
- [ ] Verify out-of-order/duplicate provider events are safe and recoverable.
- [ ] Deploy to AWS staging from CI without secrets in source.

## CMS checklist

- [ ] Update Backend OpenAPI and the shared API Contract types for payment/shipping; update consumers in the same PR.
- [ ] Connect payment/COD details, shipment/tracking and exception flags.
- [ ] Ensure the CMS never infers paid/delivered; show Backend state and allowed actions.
- [ ] Test Staff/Admin permissions, refresh and provider failure states.

## Storefront checklist

- [ ] Connect VNPay/MoMo create/return UX and read payment state from Backend.
- [ ] Display shipping fee, tracking and order status; test retry/expired/error states in supported locales.
- [ ] Connect cancellation only through Backend-provided action/rule; show payment/refund result and late-payment errors.
- [ ] Never let the client return URL mark payment, refund or inventory as successful.

## Phase exit checklist

- [ ] Backend OpenAPI changes and affected consumer updates land together with passing workspace typechecks.
- [ ] J6 and J8 pass; payment IPN/reconciliation, shipment callbacks, retries and exception recovery are tested.
- [ ] CMS and Storefront display Backend-authoritative status.
- [ ] Staff actions and Buyer cancellation obey ownership, permissions and order state.
- [ ] AWS staging runs the current `dev` of all three applications.
- [ ] Every Phase 4 Work Item has a Ticket.
- [ ] Every Feature of this Phase is Feature Done ([features](../features.md)).

[be-29]: ../../plan/tasks/todo/26-online-payment.md
[ws-27]: ../../plan/tasks/todo/27-online-checkout-settlement.md
[ws-28]: ../../plan/tasks/todo/28-reconciliation-expiry.md
[be-31]: ../../plan/tasks/todo/30-buyer-cancellation.md
[be-32]: ../../plan/tasks/todo/31-ghn-fulfillment.md
[be-33]: ../../plan/tasks/todo/32-staff-order-operations.md
[be-88]: ../../plan/tasks/todo/56-inventory-reservation-rows.md
[sf-04]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/04-order-status-badge-i18n/spec.md
