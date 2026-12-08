# Rules of the plan

How the plan is kept, and what "done" means. Terms are defined in the [glossary](../../../GLOSSARY.md).

## Tracking

### Three layers

| Layer     | Lives in                                                        | Owns                                                                                                                                                                   |
| --------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase     | `phases/phase-N.md`                                             | Goal, Work breakdown, checklists, exit gate                                                                                                                            |
| Work Item | A row of a Phase's **Work breakdown**                           | One module × one application or the workspace, pointing at one Ticket, a journey (`J0`–`J9`), `API CONTRACT` or `NEW`; its Feature column names the Features it serves |
| Ticket    | The owning application's or workspace's `docs/supporting/plan/` | Requirement, acceptance criteria, status                                                                                                                               |

- The Work breakdown is the only place that maps a Ticket to a Phase. Ticket files are not edited for it.
- `API CONTRACT`: done when Backend OpenAPI and `packages/api-contract/package.json` both exist.
- `NEW`: no Ticket yet. Planning is rolling: each Phase gets its Tickets before it starts, and that is an exit item of the Phase before it.
- **Carry-over** (`yes`): open or recorded as debt before the plan was agreed on 2026-11-30.
- New workspace Tickets use `blocked-by` for dependencies between Tickets. Existing `Cross-repo blocked by:` lines are migration metadata for legacy app Tickets; preserve their meaning while dependencies are being reconciled, but do not add new cross-repository dependencies.

### Order of work

- **No open Ticket stays outside the plan.** Every open Ticket of the three applications or workspace is a Work Item, or is moved to `wontfix` with its reason.
- **Foundation first:** each application finishes its [Phase 0](phases/phase-0.md) Work Items before it starts a Feature.
- **Phase order per application:** a Ticket of a later Phase starts only when no Ticket of an earlier Phase is startable in that application. The audit reports other cases under "Làm vượt Phase".
- **Finish open work first:** no new plan (a new Initiative, or Tickets for `NEW` rows) starts while an earlier Phase has a startable Carry-over Ticket.
- Exception, decided on 2026-12-01: be-demo#29 continues (it was already in progress).

### Audit

Run `node scripts/audit.mjs` from the workspace root. It rewrites [plan.md](plan.md): MVP and post-MVP totals, then Phase → work (Module or Feature) → what each application/workspace does, with Ticket links and status. `--stdout` prints it instead. Older dated snapshots are in git history.

Its tests are `scripts/audit.test.mjs`: `node --test "scripts/*.test.mjs"` builds a fake workspace in a temporary folder and stubs git. The `Workspace scripts` job of `ci.yml` runs them on every CI run. Change the script only with a test for the branch you change.

- **Inputs:** the Work breakdowns, Ticket status in each application/workspace plan (YAML `status:` or a `Status:` line), and journey status from [critical journeys](../../canonical/testing/critical-journeys.md).
- **Output:** progress by Phase and application/workspace; every Work Item grouped by Module or Feature with its Ticket, status and blockers; open Tickets outside the plan; MVP work out of Phase order; stale links.
- A journey counts only when `e2e/` exists.

### Writing these documents

- Living documents name a Ticket (`be-demo#51`, `cms#06/07`) and link to its spec. They never copy its status. Fix a link that broke because the Ticket moved between `todo/` and `done/` when you touch the line.
- `[ ]` means not verified yet. Mark `[x]` only with implementation or test evidence; "done" in a tracker alone is not evidence.
- `plan.md` is generated: never edit it. Hand-written reviews in `reports/` are snapshots and are never edited, except to fix a link.
- Product states use the Backend terms `draft`, `active`, `archived`. "Back-office" is the operating surface; the application is the CMS.
- One fact lives in one file. Link to it instead of repeating it.
- This workspace is public. A document here speaks only about this project: no names, paths or data of the machine, other people or other projects. Reviewers of a docs PR check this line.

## Definition of done

Decided on 2026-12-01. **Feature**, **Feature Done** and **Foundation Work Item** are defined in the [glossary](../../../GLOSSARY.md).

### Feature Done

A Feature is Feature Done only when all three hold. A Ticket done in one application never makes a Feature done.

1. **Backend:** the API Contract is defined by Backend OpenAPI, with generated types in `@fashion-store/api-contract`, and e2e tests for the happy path, permissions, validation errors and the concurrency or idempotency cases its business rules name.
2. **Each application that exposes it (CMS, Storefront):**
   - consumes the shared `@fashion-store/api-contract` types;
   - calls the endpoints through generated contract types, with no hand-written path or response cast;
   - uses no MSW or mock data in the shipped code path;
   - has tests for its loading, empty, error and permission states.
3. **Full stack:** its journey (`J0`–`J9`) passes in `e2e/` against the real Backend, when the Feature has one.

The Features and their state are in [features](features.md).

### Foundation

A Foundation Work Item changes nothing a person can see, and names the Features it unblocks ([foundations](phases/phase-0.md#foundations-and-the-features-they-unblock)).

- **Belongs in Phase 0:** CI, test infrastructure, shared API Contract types, typed HTTP boundary, structure, runtime, mock boundary, Node version.
- **CMS modules:** a module is restructured in Phase 0 only when its Backend API is already published (Products, Categories, accounts and roles, Vouchers). The others are restructured just before they are integrated, so no screen is rewritten twice.
- **Not a foundation:** anything visible. CMS UI hardening is polish: it runs in the Phase of its screen and does not gate Feature Done. The exceptions are UI01 and UI02, which are shared infrastructure.

### Phase complete

A Phase is complete when every Work Item in it is done, Carry-over included, **and** its exit checklist is checked with evidence. Work Items at 100% are not enough on their own.

## Contract

Backend owns [`openapi.json`](../../../apps/backend/docs/openapi/openapi.json); `packages/api-contract` generates the types consumed by CMS and Storefront. Contract and consumer changes land together, with CI typechecking affected applications. See [workspace flow](../../agents/workspace.md).
