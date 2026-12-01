# Release gates and decisions

## Open decisions to resolve

| Gap | Current evidence | Decision / approval needed | Impact |
|---|---|---|---|
| CMS Product list reference | [cms#01/07 product-list-reference][cms-01-07] is `ready-for-human` | Approve or revise the Product list reference before reusing its pattern | Blocks design rollout, not Backend API |
| Category content handoff | Category scope accepted; locale/translation/media/cache handoff remains open ([category-end-to-end][cms-cat]) | Confirm translation editing/display, missing-image fallback/crop and cache invalidation | Blocks Category end-to-end acceptance |
| PDP availability UX | Business requires that an unavailable Variant cannot be purchased; the catalog model has no stock. Journey J0 already expects an out-of-stock label | Decide whether to show an availability label or only disable purchase when Backend says unavailable, then align J0; do not expose exact quantity without a requirement | UX choice; Backend must always enforce stock |
| Return model | Backend baseline: Staff records and decides per line; [storefront#06][sf-06]: Buyer request for whole order | Keep Backend baseline unless explicitly adding Buyer self-service/whole-order return | Blocks consumer return feature until contract aligned |
| P2/reporting exception | US-1003 revenue report is P2 and remains in MVP absent approval | Complete P2 or explicitly approve a scoped exception with owner/risk/mitigation | MVP release scope |
| Launch and operational profile | Draft NFRs are not SLAs | Confirm launch scale, load thresholds, availability/RPO/RTO, GHN fallback and support owner | Production sizing and operational readiness |
| Legal/accounting content and rules | Business documentation identifies unresolved compliance/revenue matters | Confirm invoice/VAT, retention, privacy/erasure, incident/data transfer, return policy and website notification | Go-live blocker |

## Decided

| Decision | Date | Where |
|---|---|---|
| Staff COD orders split from be-demo#33 into their own Ticket | 2026-11-30 | [be-demo#53][be-53], Phase 2 |
| P2 is part of the MVP; a P2 story is dropped only through an approved exception | 2026-12-01 | [`03-user-stories.md`][stories] (be-demo PR #164) |
| Admin Settings move from Phase 2 to Phase 4, with their Backend API in be-demo#36 | 2026-12-01 | [Phase 4](phases/phase-4.md) |
| J1 checks the order email only once be-demo#35 ships (Phase 4) | 2026-12-01 | [Phase 2](phases/phase-2.md#cross-repository-e2e-checklist) |
| The full-stack E2E suite and AWS staging are Work Items (Phase 1 and Phase 3), not Phase 5 work | 2026-12-01 | [Phase 1](phases/phase-1.md), [Phase 3](phases/phase-3.md) |
| CMS restructure (cms#06) runs module by module inside the Phase that integrates the module | 2026-12-01 | [README](README.md#tracking-progress) |
| Progress is tracked by Work breakdown tables plus the generated audit report | 2026-12-01 | [README](README.md#tracking-progress) |
| Backend catalog acceptance needs no Ticket: the Storefront catalog e2e tests already prove visibility rules | 2026-12-01 | [Phase 1](phases/phase-1.md#backend-checklist) |
| The unpublished contract becomes Work Item P1-CON-BE; the audit warns whenever `dev` differs from the latest tag | 2026-12-01 | [Phase 1](phases/phase-1.md) |
| Workspace work (the `e2e/` suite) gets Tickets in a narrow workspace `docs/plan/` | 2026-12-01 | [workspace plan](../plan/README.md) |
| Cross-repository blockers go on a `Cross-repo blocked by:` line, not in `blocked-by` | 2026-12-01 | [README](README.md#tracking-progress) |
| No open Ticket stays outside the plan; finish open Carry-over before starting new plans | 2026-12-01 | [README](README.md#tracking-progress) |
| CMS UI hardening issues run in the Phase of their screen: 01, 02, 13 and 08, 10, 11 in Phase 1; 09 in Phase 2; 12 in Phase 4; 14, 15 in Phase 5 | 2026-12-01 | [Phase 1](phases/phase-1.md) |
| be-demo#11 (Render + Neon demo) dropped: AWS staging covers it | 2026-12-01 | [Roadmap](release-roadmap.md#demo-track) |
| Backend debt recorded after the architecture migration gets Tickets: be-demo#54–56 in Phase 1, #57 in Phase 2 | 2026-12-01 | [Phase 1](phases/phase-1.md), [Phase 2](phases/phase-2.md) |
| The Storefront agent-system pilot (step 8) needs no Work Item: `pnpm agent-run` already delivered Storefront Tickets 34–48 | 2026-12-01 | — |
| Keep the polyrepo (ADR 0001 re-examined): a monorepo was considered and declined | 2026-12-01 | [ADR 0001](../adr/0001-polyrepo-with-coordination-repo.md) |
| PR title and body checks run as reusable workflows from this repository; the daily `Workspace` workflow checks sync drift, the plan and links | 2026-12-01 | [ADR 0005](../adr/0005-one-git-flow.md) |
| First release (`dev → main`, tag `v0.1.0`) of the three applications is deferred; release PRs be-demo#167, fashion-store-cms#99, fe-ecommerce-nike-style#163 were closed unmerged | 2026-12-01 | — |
| CMS moves to Node 24 (Carry-over in Phase 1) | 2026-12-01 | [Phase 1](phases/phase-1.md) |
| A Feature counts as done only when Backend, every exposing application and its journey meet Feature Done; foundations name the Features they unblock | 2026-12-01 | [README](README.md#tracking-progress), [features](features.md) |
| Category decisions category-e2e 04, 05, 07 were resolved on 2026-11-19; only Wayfinder bookkeeping kept them open | 2026-12-01 | [review](review-2026-12-01.md) |
| cms#06 runs as parallel tracks after the 07 pilot (08; 09–10; 11 then 12/13; 14), each PR still reviewed on its own; 05 is blocked by 04c and is split | 2026-12-01 | [review](review-2026-12-01.md#10-decisions-still-open-for-the-user) |
| CMS UI hardening (cms#01) is polish: it runs in the Phase of its screen and does not gate Feature Done | 2026-12-01 | [features](features.md) |
| Wishlist is not hidden; its API is integrated later (Feature F23, needs a story and a Phase) | 2026-12-01 | [features](features.md#not-in-any-feature) |
| The guest cart keeps the `X-Cart-Session` header; the Backend declares it in the contract (be-demo#66) | 2026-12-01 | [Phase 0](phases/phase-0.md) |
| cms#06/09 (accounts, roles) and 10 (Vouchers) join Phase 0, since their API is published | 2026-12-01 | [Phase 0](phases/phase-0.md) |
| The Storefront uses `openapi-fetch` for path-checked calls (storefront#54) | 2026-12-01 | [Phase 0](phases/phase-0.md) |
| Phase 0 becomes "Foundation and decisions": each repository finishes its Phase 0 Work Items before any Feature; be-demo#56 moves to `wontfix` until after go-live; CMS Node 24 and storefront#33 join Phase 0 | 2026-12-01 | [Phase 0](phases/phase-0.md) |
| Default branch of the three applications is `dev` until their first release, so scheduled and manual workflows run; switch to `main` at that release | 2026-12-01 | `shared/agents/git-flow.md` |

## Go-live checklist

- [ ] All P1 requirements are implemented and have evidence.
- [ ] P2 is complete or each exception is explicitly approved with owner, risk and mitigation.
- [ ] Backend Contract Versions are published and consumers pin compatible versions.
- [ ] Full-stack E2E covers catalog → purchase → fulfillment → after-sales on production-like APIs.
- [ ] AWS deploy, DB migration/rollback, secrets, monitoring, backup/restore and runbooks are verified.
- [ ] Legal, Accounting, Business and Operations gates have owners and evidence.
- [ ] Launch profile and measurable load/correctness thresholds are approved; draft NFRs are not treated as SLAs.

## External Release Gates

Legal and accounting answers take weeks and shape Phase 4 work, so each gate has a deadline Phase, not only the go-live check.

Every gate names one person (First Last) and a date. Assigned owners are still missing as of 2026-12-01.

| Owner | Confirmation needed | Decided before | Person | Deadline |
|---|---|---|---|---|
| Legal | Erasure deadline, incident notification, cross-border data transfer, return policy and website requirements | Phase 4 starts | _unassigned_ | — |
| Accounting | E-invoice/VAT, export data and retention duration for payload/address data | Phase 4 starts | _unassigned_ | — |
| Business/Operations | Launch scale, GHN/fallback shipping operation, support ownership | Phase 3 starts | _unassigned_ | — |
| Business/Operations | Business/policy content and Ministry of Industry and Trade website notification | Phase 5 starts | _unassigned_ | — |
| Engineering/Release | AWS, secrets, deploy/migration/rollback, backup/restore, monitoring, email/workers, E2E and approved load/correctness thresholds | Go-live | _unassigned_ | — |

## Cross-repository contract rule

This is the only copy of the rule in these documents; the full flow is in [`shared/agents/workspace.md`](../../shared/agents/workspace.md).

Backend merges and publishes the numbered Contract Version first. CMS and Storefront then pin it, run `gen:api`, update consumers and tests, and merge only after CI passes. A consumer must not rely on an unpublished local OpenAPI file.

[cms-01-07]: ../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md
[cms-cat]: ../../cms/docs/plan/initiatives/category-end-to-end/map.md
[sf-06]: ../../fe-ecommerce-nike-style/docs/plan/tasks/todo/06-order-return-lifecycle/spec.md
[stories]: ../../be-demo/docs/business/03-user-stories.md
[be-53]: ../../be-demo/docs/plan/tasks/todo/53-staff-cod-order-operations/spec.md
