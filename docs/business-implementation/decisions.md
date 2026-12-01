# Decisions

Living. Open decisions first, then the log of decisions taken. A decision taken here is not repeated elsewhere; other documents link to it.

## Open

| Decision | Current evidence | Proposal | Blocks |
|---|---|---|---|
| Return model and after-delivery design ([be-demo#52][be-52]) | Rules decided 2026-11-29; one schema choice open | Drop `return_shipping_paid_by`: derivable from `reason` (BR-RET-06) | be-demo#33, #34, storefront#06 |
| Tier 1 contract needs ([cms#05/07][cms-05-07]) | `ready-for-human`; answers feed be-demo#53 and #65 | Answer while writing be-demo#65 | Phase 2 Orders and Inventory |
| Product list reference ([cms#01/07][cms-01-07]) | Built on `feat/product-list-reference`, waiting for visual approval | Approve at desktop and 375px, light and dark | cms#01/08 rollout |
| PDP availability UX | No stock on a Variant in the catalog; J0 expects an out-of-stock label | Disable purchase when the Backend says unavailable; show a label without exact quantity | J0, F04, F08 |
| Refresh cookie scope | `Path=/api/v1/auth; SameSite=Strict`: server-rendered Storefront pages cannot see the session | Keep; the Storefront loads account and checkout data in the browser (storefront#50) | SSR of account pages |
| `onShelfQuantity` and the inventory → catalog boundary ([be-demo#65][be-65]) | Backend meaning differs from the glossary; inventory may not call catalog | Decide in be-demo#65 before code | F10 |
| Wishlist story and Phase (F23) | Not hidden; no story, no endpoint | Write the story, then give it a Phase before go-live | Go-live |
| P2 reporting exception (US-1003) | P2 stays in the MVP unless approved | Complete it, or approve an exception with owner, risk and mitigation | MVP scope |
| Release Gate persons and deadlines | Agreed to assign; names missing | Name one person and a date per gate ([release gates](release-gates.md)) | Phase 3 start |

## Log

`Holds` is `yes` while the decision is current, or names the decision that replaced it.

| Date | Decision | Holds |
|---|---|---|
| 2026-11-19 | Category visibility, management and auto-translation behaviour (category-e2e 04, 05, 07) | yes |
| 2026-11-30 | Staff COD orders split from be-demo#33 into [be-demo#53][be-53] | yes |
| 2026-12-01 | P2 is part of the MVP; a P2 story is dropped only through an approved exception ([user stories][stories], be-demo PR #164) | yes |
| 2026-12-01 | Admin Settings move to Phase 4, with their API in be-demo#36 | yes |
| 2026-12-01 | J1 checks the order email only once be-demo#35 ships (Phase 4) | yes |
| 2026-12-01 | The full-stack E2E suite and AWS staging are Work Items, not Phase 5 work | yes; the suite moved to Phase 0 (Phase 0 is foundation) |
| 2026-12-01 | CMS restructure runs module by module inside the Phase that integrates the module | Narrowed by "Phase 0 is foundation": modules with a published API are restructured in Phase 0 |
| 2026-12-01 | Progress is tracked by Work breakdowns plus the generated audit report ([tracking](rules/tracking.md)) | yes |
| 2026-12-01 | Backend catalog acceptance needs no Ticket: the Storefront catalog e2e tests prove visibility | yes |
| 2026-12-01 | The unpublished contract becomes a `CONTRACT` Work Item; the audit warns when `dev` differs from the latest tag | yes; published as `openapi-v0.7.1` |
| 2026-12-01 | Workspace work (`e2e/`) gets Tickets in the workspace `docs/plan/` | yes |
| 2026-12-01 | Cross-repository blockers go on a `Cross-repo blocked by:` line | yes |
| 2026-12-01 | No open Ticket stays outside the plan; finish open Carry-over before new plans | yes |
| 2026-12-01 | CMS UI hardening runs in the Phase of its screen | yes; UI01, UI02 in Phase 0 |
| 2026-12-01 | be-demo#11 (Render + Neon demo) dropped: AWS staging (Phase 3) serves demos | yes |
| 2026-12-01 | Backend debt after the architecture migration gets Tickets: be-demo#54–57 | yes; #56 is `wontfix` until after go-live, #57 is Phase 0 |
| 2026-12-01 | The Storefront agent-system pilot needs no Work Item | yes |
| 2026-12-01 | Keep the polyrepo ([ADR 0001](../adr/0001-polyrepo-with-coordination-repo.md)) | yes |
| 2026-12-01 | PR checks run as reusable workflows; the daily `Workspace` workflow checks sync drift, the plan and links ([ADR 0005](../adr/0005-one-git-flow.md)) | yes |
| 2026-12-01 | First release (`dev → main`, `v0.1.0`) of the three applications deferred | yes |
| 2026-12-01 | Default branch of the applications is `dev` until their first release | yes |
| 2026-12-01 | A Feature counts as done only at Feature Done ([definition of done](rules/definition-of-done.md)) | yes |
| 2026-12-01 | Phase 0 is "Foundation and decisions": each repository finishes it before any Feature | yes |
| 2026-12-01 | be-demo#56 moves to `wontfix` until after go-live; CMS Node 24 and storefront#33 join Phase 0 | yes |
| 2026-12-01 | cms#06 runs as parallel tracks after the 07 pilot, each PR reviewed; 05 is split into 05a–05d | yes |
| 2026-12-01 | cms#06/09 (accounts, roles) and 10 (Vouchers) join Phase 0: their API is published | yes |
| 2026-12-01 | The Storefront uses `openapi-fetch` for path-checked calls (storefront#54) | yes |
| 2026-12-01 | The guest cart keeps the `X-Cart-Session` header; the Backend declares it in the contract (be-demo#66) | yes |
| 2026-12-01 | Wishlist is not hidden; its API is integrated later (F23) | yes |
| 2026-12-01 | Dependabot never opens major-version updates (every ecosystem, `dependency-name: '*'`); a major version is planned work with its own Ticket. Security updates stay on and move only to the smallest patched version | yes |
| 2026-12-01 | Consumers pin the latest Contract Version when their Ticket starts (`openapi-v0.8.0` today, straight from `v0.7.0`); plans name no fixed number. A dependency update that changes `openapi.json` fails CI (be-demo#68) ([decision](../plan/initiatives/phase-0-decisions/issues/01-consumer-contract-pin.md)) | yes |

[be-52]: ../../be-demo/docs/plan/tasks/todo/52-after-delivery-rules-design/spec.md
[be-53]: ../../be-demo/docs/plan/tasks/todo/53-staff-cod-order-operations/spec.md
[be-65]: ../../be-demo/docs/plan/tasks/todo/65-inventory-list-movement-history/spec.md
[cms-05-07]: ../../cms/docs/plan/tasks/todo/05-three-repo-restructure/issues/07-tier1-contract-needs.md
[cms-01-07]: ../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md
[stories]: ../../be-demo/docs/business/03-user-stories.md
