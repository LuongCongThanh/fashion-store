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

**Sync PR**:
The one open pull request per application that brings the application's copies of the workspace's shared guidance and Git tooling up to date with the workspace.
_Avoid_: shared-sync PR, sync branch

## Planning

**Ticket**:
One numbered unit of work. Its status moves `todo` → `ready-for-agent` → `in-progress` → `done`, or ends in `wontfix`; only a person moves it to `ready-for-agent`, and it is `done` only once its PR is merged. Its spec is the source of truth for that status.
_Avoid_: task (when meaning the whole folder), card

**Initiative**:
A larger body of work that is broken into several Tickets or issues, led by one map of the whole.
_Avoid_: wayfinding, plans, epic

## Documentation

**Canonical docs**:
The rules people and agents must follow when writing code and building features in a repository. Only source and config outrank them.
_Avoid_: final docs, main docs, official docs

**Supporting docs**:
Plans, research, reports and history that inform the work but are never a basis for code.
_Avoid_: extra docs, secondary docs, notes

## Release

**Phase**:
One stage of the plan to release the MVP to production, ending in a completion gate that needs evidence across the applications it touches.
_Avoid_: milestone, sprint, stage

**Work Item**:
One row of a Phase's Work breakdown: one module in one repository, pointing at the Ticket that delivers it, a full-stack journey, or `NEW` while no Ticket exists yet.
_Avoid_: task, subtask (when meaning the row)

**Feature**:
One business capability a person can use from start to finish, such as "Staff confirms a COD order", delivered by the Backend together with every application that exposes it to that person. A Feature groups the Work Items of all repositories that deliver it.
_Avoid_: module (when meaning the capability), ticket, story

**Feature Done**:
The state of a Feature whose Backend API is in a published Contract Version, which every exposing application calls on the real Backend through the generated contract types (no mocks), and which has passing tests on the Backend, in each consuming application, and in its full-stack journey when one exists. A Ticket being done in one repository never makes a Feature done.
_Avoid_: done (alone, for a Feature), integrated, finished

**Foundation Work Item**:
A Work Item that changes no behaviour a person can see: restructure, refactor, tooling, test infrastructure or environment. It exists only to let named Features reach Feature Done, and names those Features; a Foundation Work Item that enables no Feature is out of the plan.
_Avoid_: tech task, chore (when meaning the Work Item), refactor ticket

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
