# Tracking progress

How the plan is kept. Terms are defined in the [glossary](../../../GLOSSARY.md); what "done" means is in [definition of done](definition-of-done.md).

## Three layers

| Layer | Lives in | Owns |
|---|---|---|
| Phase | `phases/phase-N.md` | Goal, Work breakdown, checklists, exit gate |
| Work Item | A row of a Phase's **Work breakdown** | One module × one repository, pointing at one Ticket, a journey (`J0`–`J9`), `CONTRACT` or `NEW` |
| Ticket | The owning repository's `docs/plan/` | Requirement, acceptance criteria, status |

- The Work breakdown is the only place that maps a Ticket to a Phase. Ticket files are not edited for it.
- `CONTRACT`: done when the contract on the Backend's `dev` equals the latest published Contract Version.
- `NEW`: no Ticket yet. Planning is rolling: each Phase gets its Tickets before it starts, and that is an exit item of the Phase before it.
- **Carry-over** (`yes`): open or recorded as debt before the plan was agreed on 2026-11-30.
- A blocker that a Ticket's own `blocked-by` cannot hold (another repository, another CMS feature, a Contract Version) goes on a `Cross-repo blocked by:` line, for example `Cross-repo blocked by: be-demo#30, cms#06/11, openapi-v0.7.1`.

## Order of work

- **No open Ticket stays outside the plan.** Every open Ticket of the four repositories is a Work Item, or is moved to `wontfix` with its reason.
- **Foundation first:** each repository finishes its [Phase 0](../phases/phase-0.md) Work Items before it starts a Feature.
- **Phase order per repository:** a Ticket of a later Phase starts only when no Ticket of an earlier Phase is startable in that repository. The audit reports other cases under "Làm vượt Phase".
- **Finish open work first:** no new plan (a new Initiative, or Tickets for `NEW` rows) starts while an earlier Phase has a startable Carry-over Ticket.
- Exceptions, both decided on 2026-12-01: be-demo#29 continues (it was already in progress), and be-demo#54 (security) may run before the Backend's Phase 0 closes.

## Audit

Run `node scripts/audit.mjs` from the workspace root. It writes `reports/status-YYYY-MM-DD.md`, or prints it with `--stdout`. Writing the report also rewrites [plan.md](../plan.md) (Phase → work → what each repository does); `--plan` rewrites only that file.

- **Inputs:** the Work breakdowns, Ticket status in every repository (YAML `status:` or a `Status:` line), journey status from [critical journeys](../../testing/critical-journeys.md), and the pinned Contract Versions.
- **Output:** progress by Phase, repository and module; blocked Work Items; missing Tickets; open Tickets outside the plan; work out of Phase order; stale links.
- A journey counts only when `e2e/` exists.

## Writing these documents

- Living documents name a Ticket (`be-demo#51`, `cms#06/07`) and link to its spec. They never copy its status. Fix a link that broke because the Ticket moved between `todo/` and `done/` when you touch the line.
- `[ ]` means not verified yet. Mark `[x]` only with implementation or test evidence; "done" in a tracker alone is not evidence.
- Snapshots in `reports/` are never edited. Record a new state as a new dated file.
- Product states use the Backend terms `draft`, `active`, `archived`. "Back-office" is the operating surface; the application is the CMS.
- One fact lives in one file. Link to it instead of repeating it.
- These repositories are public. A document here speaks only about this project: no names, paths or data of the machine, other people or other projects. Reviewers of a docs PR check this line.
