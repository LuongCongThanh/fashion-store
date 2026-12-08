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
    P6["Phase 6 · Post-MVP atelier"]

    P0 --> P1 --> P2 --> G2
    G2 -- "No: fix owning app" --> P2
    G2 -- "Yes" --> P3 --> P4 --> P5 --> G5
    G5 -- "No: resolve blocker" --> P5
    G5 -- "Yes" --> LIVE --> P6
```

## Phases

| Phase                  | Goal                                                              | Features | Exit gate                                                                            |
| ---------------------- | ----------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------ |
| [0](phases/phase-0.md) | Foundation of every application and the workspace; open decisions | —        | Foundation checklists and decisions done; `e2e/` runs nightly                        |
| [1](phases/phase-1.md) | Catalog from CMS to Storefront                                    | F01–F04  | [Catalog workflow](phases/phase-1.md#catalog-workflow) passes except Add to Cart; J0 |
| [2](phases/phase-2.md) | Real-API Catalog → COD                                            | F05–F12  | J1–J5, J7; a COD order confirmed by Staff into ĐANG ĐÓNG GÓI                         |
| [3](phases/phase-3.md) | Online payment and shipping; AWS staging                          | F13–F15  | J6, J8; retry, webhook, IPN and exception cases                                      |
| [4](phases/phase-4.md) | After-sales, notifications, compliance                            | F16–F22  | J9; P1 complete; P2 complete or excepted                                             |
| [5](phases/phase-5.md) | Production readiness                                              | —        | J0–J9 on staging; every Release Gate evidenced; go-live approved                     |
| [6](phases/phase-6.md) | Post-MVP consultation and 3D atelier                              | —        | Deferred work only; does not gate the MVP release                                    |

Feature F23 (wishlist) has no Phase yet ([decisions](decisions.md#open)).

## Execution plan

Updated 2026-12-08. The order in which work runs across the applications and workspace. Each application keeps its own order, with links to every Ticket, in its `docs/supporting/plan/README.md` ("Thứ tự thực hiện"); this section shows the waves and application dependencies. Status lives only in each Ticket and in the [audit](rules.md#audit).

Rules behind the order: [order of work](rules.md#order-of-work). Decisions Phase 0 still needs: the [Phase 0 decisions map](../plan/initiatives/phase-0-decisions/map.md).

### Phase 0, in waves

**First, before the rest of Wave 1 (decided 2026-12-03):** the Windows and flaky-test Tickets, because flaky tests turn CI red at random: be-demo#78 and be-demo#215 (`scripts/hooks/hook-parity.spec.ts` hit the 5 s timeout under a full run), cms#08/04, storefront#56 and storefront#58. Then the CI change-group Work Items (P0-FND-BE-CIGROUP, P0-FND-CMS-CIGROUP, P0-FND-SF-CIGROUP), which get their Tickets first.

A wave starts when the Tickets it waits on are merged, not when the whole previous wave is done. Tickets inside one wave run in parallel (at most five agent worktrees at once).

```mermaid
flowchart LR
    subgraph W1["Wave 1 · now"]
        BE1["Backend: #58 e2e CI gate · #66 X-Cart-Session · #52 after-delivery design · #67 Windows · #68 contract guard"]
        CMS1["CMS: 08/01 pin · 04d · 05a · 08/02–08/05 · UI01 · UI02"]
        SF1["Storefront: #54 API client · #33 · #56"]
        WS1["Workspace: 01 e2e suite · 02 audit tests · 03–06 tooling"]
        D1["Decisions: Tier 1 gaps · users owner · Release Gates"]
    end
    subgraph W2["Wave 2"]
        BE2["Backend: #59–#64 e2e gaps · #57 users owner"]
        CMS2["CMS: 05b → 05c → 05d"]
        SF2["Storefront: #55 mock boundary"]
    end
    subgraph W3["Wave 3"]
        CMS3["CMS: 06 typed → 07 Products pilot → 08 · 09 · 10"]
        D3["Decision: Product list reference (after 07)"]
    end
    BE1 -- "#58" --> BE2
    D1 -- "users owner" --> BE2
    CMS1 -- "05a" --> CMS2
    SF1 -- "#54" --> SF2
    CMS1 -- "08/01" --> CMS3
    CMS2 -- "05d" --> CMS3
    CMS3 -- "07" --> D3
```

| Wave    | Backend                                                                                                                                                    | CMS                                                                                                                                                                    | Storefront                                                                                                                                                                                                                                                                 | Workspace and decisions                                                                                                                                 |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · now | be-demo#58 e2e as a required check; #66 `X-Cart-Session` in the API Contract; #52 after-delivery design; #67 `agents:check` on Windows; #68 contract guard | cms#08/01 shared API Contract types; 06/04d; 06/05a; 08/02 no-contract call-sites; 08/03 Node 24; 08/04 test timeouts; 08/05 local UI check; 01/01, 01/02 UI hardening | storefront#54 `/api/v1` client; #33 remove `/admin` guard; #56 Windows tooling tests                                                                                                                                                                                       | workspace#01 e2e suite; #02 audit tests first (every number depends on it); #03–#06 tooling. Decisions: Tier 1 gaps, `users` owner, Release Gate owners |
| 2       | #59–#64 e2e gaps, after #58, in parallel; #57 after the `users` owner decision                                                                             | 05b → 05c → 05d, one after another                                                                                                                                     | #55 MSW boundary and Playwright on a real Backend, after #54                                                                                                                                                                                                               | workspace#01 keeps going until J0 runs nightly                                                                                                          |
| 3       | —                                                                                                                                                          | 06 typed endpoints (needs 05d and 08/01) → 07 Products pilot → 08, 09, 10 in parallel                                                                                  | #59 shop route structure, #62 search JSON-LD, #63 git test isolation and #64 `(auth)` shared `_lib` in parallel; then #60 catalog listing results, #61 mutation toasts and #65 Backend code placed by who uses it in parallel. #59, #64 and #65 merge before #50–#53 start | Product list reference approved on the restructured code (cms#01/07)                                                                                    |

Cross-application waits in Phase 0:

- be-demo#66 merged → the shared API Contract types include `X-Cart-Session` → affected consumers can use them in the same workspace change.
- Tier 1 gaps decision → may add Backend Tickets for Phase 2–3 before Phase 0 closes.
- Phase 0 closes when every application's and workspace's Work Items, the foundation checklists and the decisions are done ([exit checklist](phases/phase-0.md#phase-exit-checklist)).

### Phase 1 to 5

Every Work Item of these Phases, per application/workspace, with its Ticket: [plan](plan.md). Waves are drawn when an application's Phase 0 closes. Phase 3–5 `NEW` rows get Tickets before their Phase starts, as the exit item of the Phase before it.
