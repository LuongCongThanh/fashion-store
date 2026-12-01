# Release roadmap

Production release targets the agreed MVP: every P1 story, and every P2 story unless an exception is approved (see [release gates](release-gates.md)). Production is planned for AWS.

## Roadmap diagram

```mermaid
flowchart TB
    P0["Phase 0 · Foundation + decisions"]
    P1["Phase 1 · Catalog Features"]
    P2["Phase 2 · Catalog → COD across repos"]
    G2{"Real-API Catalog → COD E2E passes?"}
    P3["Phase 3 · Online payment + GHN"]
    P4["Phase 4 · After-sales + compliance"]
    P5["Phase 5 · Production readiness"]
    G5{"P1/P2 + Release Gates pass?"}
    LIVE(["Production release"])

    P0 --> P1 --> P2 --> G2
    G2 -- "No: fix owning repo" --> P2
    G2 -- "Yes" --> P3 --> P4 --> P5 --> G5
    G5 -- "No: resolve blocker" --> P5
    G5 -- "Yes" --> LIVE
```

## Phase summary

| Phase | Goal | Backend | CMS | Storefront | Exit gate |
|---|---|---|---|---|---|
| 0 | Foundation per repository; open decisions | e2e in CI, e2e gaps, `users` owner; design be-demo#52 | cms#06/04d–08, typed boundary, pin v0.7.1, Node 24 | One `/api/v1` client, pin v0.7.1, no MSW in production | Four foundation checklists and decisions done; `e2e/` runs nightly |
| 1 | Catalog Features F01–F04 | be-demo#51, #54, #55 | Category/Product acceptance (cms#07/01) | Accept catalog routes against real API (storefront#49) | [Catalog workflow](catalog-flow.md) and COD foundation evidenced; `e2e/` runs J0 |
| 2 | Real-API Catalog → COD | Publish COD Contract Version; be-demo#30, #53 | Accounts, Voucher, Orders, Inventory | Auth, cart, quote, COD, order lookup | J1–J5, J7 pass; COD order confirmed by Staff into ĐANG ĐÓNG GÓI |
| 3 | Online payment and shipping | be-demo#29, #31, #32, #33; AWS staging | Payment/shipping operations | Payment, tracking, cancellation | J6, J8 pass; retry/webhook/IPN and exception cases pass |
| 4 | After-sales, notifications, compliance | be-demo#34–36 and reporting | Customer/settings/report/return/audit operations | Return/refund status, data requests, legal content | J9 passes; P1 complete; P2 complete or approved exception |
| 5 | Production readiness | AWS production/observability/backup | Production CMS | Production Storefront/browser E2E | J0–J9 on staging; all Release Gates evidenced; authorize go-live |

## Order of work

A Phase gate stops consumer cutover to an API and declaring the Phase complete. Within each repository, work follows the Phase order: a Ticket of a later Phase starts only when nothing in an earlier Phase is startable in that repository (see [tracking progress](README.md#tracking-progress)). be-demo#29 was already in progress when this rule was agreed on 2026-12-01 and continues.

Next Tickets per repository (2026-12-01): each repository finishes its [Phase 0](phases/phase-0.md) first.

- **Backend:** e2e in CI (P0-CI-BE) → e2e gaps (P0-TST-BE-*), with #57 in parallel; #54 (security) may run any time. Then #51 → #30 → #53. #29 continues.
- **CMS:** pin v0.7.1 (P0-CON-CMS) and 04d now; 05a–05d → 06 → 07 → 08; no-contract call-sites after 06; Node 24, UI01, UI02 in any gap. Then cms#07/01.
- **Storefront:** API client (P0-FND-SF-API) → mock boundary (P0-FND-SF-MOCK); #33 any time. Then #49 → #50 → #51 → #52.
- **Workspace:** workspace#01, so J0 can run nightly.

## Demo track

Dropped on 2026-12-01: [be-demo#11](../../be-demo/docs/plan/tasks/wontfix/11-deploy-render-free/spec.md) (Render + Neon) moved to `wontfix`, because the AWS staging environment of [Phase 3](phases/phase-3.md) serves demos as well as E2E and load tests.

## Detailed phase checklists

- [Phase 0](phases/phase-0.md)
- [Phase 1](phases/phase-1.md)
- [Phase 2](phases/phase-2.md)
- [Phase 3](phases/phase-3.md)
- [Phase 4](phases/phase-4.md)
- [Phase 5](phases/phase-5.md)
