# Phase 4 — After-sales, notifications and compliance

**Goal:** deliver return/refund, transactional email, privacy, audit, settings and reporting according to approved business rules.

```mermaid
flowchart LR
    MODEL["Approved return model (be-demo#52)"]
    ORDER["Order/payment/shipping ready"]
    BE["Backend be-demo#34 returns · #35 email · #36 compliance/settings"]
    CMS["CMS: returns, customers, settings, audit, reports"]
    SF["Storefront: return/refund state, consent/data"]
    PO["Product Owner: P1/P2 decision"]
    G{"P1 done; P2 done or exception approved?"}
    MODEL --> BE
    ORDER --> BE
    BE --> CMS
    BE --> SF
    CMS --> G
    SF --> G
    PO --> G
```

## Work breakdown

Rolling plan: rows marked `NEW` get a Ticket in the owning repo before Phase 4 starts (a Phase 3 exit item).

| ID | Module | Repo | Work | Ticket | Carry-over | Feature |
|---|---|---|---|---|---|---|
| P4-RET-BE | Returns | Backend | Staff returns by line/quantity, restock choice, manual idempotent refund | [be-demo#34][be-34] | yes | F16 |
| P4-NTF-BE | Notifications | Backend | Transactional email through the outbox | [be-demo#35][be-35] | yes | F17 |
| P4-CMP-BE | Compliance | Backend | Consent, erasure, PII access audit, operating settings, reporting/export | [be-demo#36][be-36] | yes | F18, F19, F21 |
| P4-MVP-BE | Release | Backend | Backend MVP parent Ticket: closes when #26–#37 and #53 are done | [be-demo#25][be-25] | yes | — |
| P4-CUS-CMS-13 | Customers | CMS | Restructure: Customers | [cms#06/13][cms-06-13] | yes | F20 |
| P4-SET-CMS-14 | Settings | CMS | Restructure: Settings and dashboard | [cms#06/14][cms-06-14] | yes | F19, F21 |
| P4-FND-CMS-15 | Foundation | CMS | Restructure: final reconcile | [cms#06/15][cms-06-15] | yes | — |
| P4-CUS-CMS | Customers | CMS | Customer list/detail and stock count on the real API | NEW |  | F20 |
| P4-SET-CMS | Settings | CMS | Admin operating settings on be-demo#36 | NEW |  | F19 |
| P4-RET-CMS | Returns | CMS | Staff return by line and manual refund | NEW |  | F16 |
| P4-CMP-CMS | Compliance | CMS | Read-only audit/access logs and compliance requests | NEW |  | F18 |
| P4-RPT-CMS | Reporting | CMS | Revenue report and export (US-1003, P2) | NEW |  | F21 |
| P4-RET-SF-06 | Returns | Storefront | Return/refund status, realigned to the Backend per-line model | [storefront#06][sf-06] | yes | F16 |
| P4-CMP-SF | Compliance | Storefront | Consent and data requests for Guest/Customer | NEW |  | F18 |
| P4-CNT-SF | Content | Storefront | Approved company, privacy, return, shipping, payment and complaint pages | NEW |  | F22 |
| P4-E2E-J9 | E2E | Workspace | J9: delivered → return → partial accept → refund | J9 |  | F16 |
| P4-SET-CMS-UI12 | Settings | CMS | UI hardening: dashboard reference | [cms#01/12][cms-01-12] | yes | F21 |
| P4-CUS-BE | Customers | Backend | Staff Customer list/detail API (no Ticket covers it; be-demo#36 only audits access) | NEW |  | F20 |

## Backend checklist

- [ ] Confirm the approved return model and after-delivery design ([be-demo#52][be-52]).
- [ ] Implement Staff return workflow [be-demo#34][be-34] by order line/quantity, reason, receipt, restock choice and manual idempotent refund.
- [ ] Verify return window/rules; reject excess quantity, duplicate restock and refund above received payment.
- [ ] Implement transactional email [be-demo#35][be-35] through outbox after commit; test locale, duplicate/late events and retention.
- [ ] Implement consent, erasure/anonymization, Staff PII access audit, settings and reporting/export ([be-demo#36][be-36]).
- [ ] Complete erasure requests only after successful processing; preserve legally required records.

## CMS checklist

- [ ] Restructure each module (cms#06 issues 13–15) before integrating it.
- [ ] Connect Customer list/detail, stock count and revenue/export reports (Tier 2).
- [ ] Connect Admin operating settings.
- [ ] Connect Staff return by line and manual refund (Tier 4).
- [ ] Connect read-only audit/access logs and compliance requests with permission/error/retry states.
- [ ] Verify the P2 report is complete or has an approved exception.

## Storefront checklist

- [ ] Pin the released return/compliance contract and show return/refund status/history.
- [ ] Connect consent/data request and Guest/Customer behavior.
- [ ] Align [storefront#06][sf-06] with the Backend model; do not assume whole-order Buyer self-service if not approved.
- [ ] Add approved company, privacy, return, shipping, payment and complaint content.

## Product Owner checklist

- [ ] Review every P1 item.
- [ ] Complete P2 or document exception, owner, risk and mitigation.

## Phase exit checklist

- [ ] J9 passes, and J1 now also checks the order email in Mailpit.
- [ ] Return/refund, email, consent/erasure, audit, settings and reports have acceptance evidence.
- [ ] Money and inventory invariants pass tests.
- [ ] P1 is complete and P2 is complete or formally excepted.
- [ ] Every Phase 5 Work Item has a Ticket.
- [ ] Every Feature of this Phase is Feature Done ([features](../features.md)).

[be-25]: ../../../../be-demo/docs/supporting/plan/tasks/todo/25-mvp-commerce-end-to-end/spec.md
[be-52]: ../../../../be-demo/docs/supporting/plan/tasks/done/52-after-delivery-rules-design/spec.md
[be-34]: ../../../../be-demo/docs/supporting/plan/tasks/todo/34-returns-refunds/spec.md
[be-35]: ../../../../be-demo/docs/supporting/plan/tasks/todo/35-order-notifications/spec.md
[be-36]: ../../../../be-demo/docs/supporting/plan/tasks/todo/36-compliance-operations-reporting/spec.md
[cms-06-13]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/13-customers.md
[cms-06-14]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/14-settings-dashboard.md
[cms-06-15]: ../../../../cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/15-final-reconcile.md
[sf-06]: ../../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/todo/06-order-return-lifecycle/spec.md
[cms-01-12]: ../../../../cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/12-dashboard-reference.md
