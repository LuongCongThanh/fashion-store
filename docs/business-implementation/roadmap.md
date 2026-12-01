# Roadmap

Living. Production release targets the agreed MVP: every P1 story, and every P2 story unless an exception is approved ([decisions](decisions.md)). Production is planned for AWS, with AWS staging from Phase 3.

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

## Phases

| Phase | Goal | Features | Exit gate |
|---|---|---|---|
| [0](phases/phase-0.md) | Foundation of every repository; open decisions | — | Four foundation checklists and decisions done; `e2e/` runs nightly |
| [1](phases/phase-1.md) | Catalog from CMS to Storefront | F01–F04 | [Catalog workflow](catalog-flow.md) passes except Add to Cart; J0 |
| [2](phases/phase-2.md) | Real-API Catalog → COD | F05–F12 | J1–J5, J7; a COD order confirmed by Staff into ĐANG ĐÓNG GÓI |
| [3](phases/phase-3.md) | Online payment and shipping; AWS staging | F13–F15 | J6, J8; retry, webhook, IPN and exception cases |
| [4](phases/phase-4.md) | After-sales, notifications, compliance | F16–F22 | J9; P1 complete; P2 complete or excepted |
| [5](phases/phase-5.md) | Production readiness | — | J0–J9 on staging; every Release Gate evidenced; go-live approved |

Feature F23 (wishlist) has no Phase yet ([decisions](decisions.md#open)).

## Next Tickets per repository

Updated 2026-12-01. Each repository finishes its Phase 0 first ([order of work](rules/tracking.md#order-of-work)).

- **Backend:**
  - be-demo#58 (e2e as a required CI check) first.
  - Then #59–64 (e2e gaps), with #57 and #66 in parallel. #54 (security) may run any time.
  - Then #51 → #30 → #53. #29 continues.
- **CMS:**
  - cms#08/01 (pin the latest Contract Version) and 06/04d now.
  - Then 05a → 05b → 05c → 05d → 06 → 07 → 08, and 09 → 10.
  - 08/02 after 06. 08/03, UI01 and UI02 in any gap.
  - Then cms#07/01.
- **Storefront:**
  - storefront#54 → #55, and #33 any time.
  - Then #49 → #50 → #51 → #52.
- **Workspace:** workspace#01, so J0 runs nightly.
