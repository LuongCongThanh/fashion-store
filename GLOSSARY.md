# Fashion Store

A fashion e-commerce system made of three separately versioned applications that share one API contract.

## Applications

**Backend**:
The application that owns all business data and rules and exposes them through the API Contract.
_Avoid_: be-demo, server, API (when meaning the application)

**CMS**:
The back-office application where staff manage products, orders and content.
_Avoid_: admin, dashboard, backoffice

**Storefront**:
The customer-facing shop where shoppers browse and buy.
_Avoid_: fe, frontend, web, client, nike-style

## Integration

**API Contract**:
The versioned description of every endpoint the Backend offers, which the CMS and Storefront build against.
_Avoid_: schema, swagger, spec

**Contract Version**:
A published, numbered snapshot of the API Contract that the CMS and Storefront pin to.
_Avoid_: API version, openapi tag

**Breaking Change**:
A change to the API Contract that can make an existing CMS or Storefront build fail or misbehave.
_Avoid_: major change

## Planning

**Ticket**:
One numbered unit of work. Its status is `todo`, `done` or `wontfix`, and its spec is the source of truth for that status.
_Avoid_: task (when meaning the whole folder), card

**Initiative**:
A larger body of work that is broken into several Tickets or issues, led by one map of the whole.
_Avoid_: wayfinding, plans, epic

## Release

**Phase**:
One stage of the plan to release the MVP to production, ending in a completion gate that needs evidence across the applications it touches.
_Avoid_: milestone, sprint, stage

**Work Item**:
One row of a Phase's Work breakdown: one module in one repository, pointing at the Ticket that delivers it, a full-stack journey, or `NEW` while no Ticket exists yet.
_Avoid_: task, subtask (when meaning the row)

**Carry-over Ticket**:
A Ticket that was already open, or a debt that was already recorded, before the release plan was agreed on 2026-11-30. It belongs to a Phase like any other Work Item and is finished before new plans start.
_Avoid_: legacy task, old backlog

**Cross-repo blocker**:
A Ticket, issue or Contract Version in another repository (or another CMS feature) that must be done before a Ticket can start. It is written on the Ticket's `Cross-repo blocked by:` line, never in its own `blocked-by`.
_Avoid_: external dependency, upstream

**Audit report**:
The dated `status-YYYY-MM-DD.md` that `scripts/audit.mjs` generates from the Work breakdowns and the Tickets of the three repositories. Never edited by hand.
_Avoid_: status report, progress update

**Release Gate**:
A condition that must have an owner and evidence before production go-live, whether technical, legal, accounting or operational.
_Avoid_: blocker (when meaning a gate), checklist item
