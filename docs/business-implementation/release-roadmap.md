# Release roadmap

Production release targets the agreed MVP: every P1 story, and every P2 story unless an exception is approved (see [release gates](release-gates.md)). Production is planned for AWS.

## Roadmap diagram

```mermaid
flowchart TB
    P0["Phase 0 · Business/API decisions"]
    P1["Phase 1 · Catalog + commerce foundation"]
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
| 0 | Decide business rules/contracts | Define APIs, permissions and gaps; design be-demo#52 | List call-site needs | Map auth/cart/order access needs | Decisions have owner and acceptance criteria |
| 1 | Catalog and COD foundation | Verify Catalog API; be-demo#51; verify COD foundation | cms#06 01–08; Category/Product acceptance | Accept catalog routes against real API | [Catalog workflow](catalog-flow.md) and COD foundation evidenced; `e2e/` runs J0 |
| 2 | Real-API Catalog → COD | Publish COD Contract Version; be-demo#30, #53 | Accounts, Voucher, Orders, Inventory | Auth, cart, quote, COD, order lookup | J1–J5, J7 pass; COD order confirmed by Staff into ĐANG ĐÓNG GÓI |
| 3 | Online payment and shipping | be-demo#29, #31, #32, #33; AWS staging | Payment/shipping operations | Payment, tracking, cancellation | J6, J8 pass; retry/webhook/IPN and exception cases pass |
| 4 | After-sales, notifications, compliance | be-demo#34–36 and reporting | Customer/settings/report/return/audit operations | Return/refund status, data requests, legal content | J9 passes; P1 complete; P2 complete or approved exception |
| 5 | Production readiness | AWS production/observability/backup | Production CMS | Production Storefront/browser E2E | J0–J9 on staging; all Release Gates evidenced; authorize go-live |

## Working ahead of a gate

A Phase gate stops two things: consumer cutover to an API, and declaring the Phase complete. It does not stop a repository from starting the next Phase's Tickets early when their `blocked-by` are done. For example, be-demo#29 is in progress while Phase 2 is still open. The audit shows such work under its own Phase.

## Demo track

[be-demo#11](../../be-demo/docs/plan/tasks/todo/11-deploy-render-free/spec.md) deploys the Backend to Render + Neon for demos. It sits outside the Phases: it is not a Release Gate, does not block or satisfy any Phase exit, and is not evidence of production readiness.

## Detailed phase checklists

- [Phase 0](phases/phase-0.md)
- [Phase 1](phases/phase-1.md)
- [Phase 2](phases/phase-2.md)
- [Phase 3](phases/phase-3.md)
- [Phase 4](phases/phase-4.md)
- [Phase 5](phases/phase-5.md)
