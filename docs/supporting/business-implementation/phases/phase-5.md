# Phase 5 — Production readiness and go-live

**Goal:** deploy and verify the agreed MVP on production infrastructure, then close every technical and business Release Gate.

```mermaid
flowchart LR
    BE["Backend: AWS production, deploy, backup"]
    CMS["CMS: deploy, permissions, smoke tests"]
    SF["Storefront: deploy, browser E2E"]
    E2E["Full journey + correctness/load"]
    OPS["Legal / Accounting / Operations gates"]
    G{"All P1/P2 and Release Gates pass?"}
    LIVE(["PRODUCTION GO-LIVE"])
    BE --> CMS --> E2E
    BE --> SF --> E2E
    E2E --> G
    OPS --> G
    G -- "No: resolve blocker" --> BE
    G -- "Yes" --> LIVE
```

AWS staging already exists from Phase 3; this Phase promotes the same setup to production.

## Work breakdown

Rolling plan: rows marked `NEW` get a Ticket in the owning application before Phase 5 starts (a Phase 4 exit item).

| ID             | Module       | Repo       | Work                                                                                                       | Ticket                    | Carry-over | Feature |
| -------------- | ------------ | ---------- | ---------------------------------------------------------------------------------------------------------- | ------------------------- | ---------- | ------- |
| P5-DEP-BE      | Deploy       | Backend    | AWS production: topology, secrets, migrations/rollback, workers, health, alerts                            | NEW                       |            | —       |
| P5-OPS-BE      | Deploy       | Backend    | Backup/restore drill and incident/recovery runbooks                                                        | NEW                       |            | —       |
| P5-DEP-CMS     | Deploy       | CMS        | Production build, environment, API origin, smoke tests                                                     | NEW                       |            | —       |
| P5-DEP-SF      | Deploy       | Storefront | Production domain, HTTPS, cookies, locale, SEO, browser journeys                                           | NEW                       |            | —       |
| P5-E2E-LOAD    | E2E          | Workspace  | Load and correctness run on staging against the approved thresholds                                        | NEW                       |            | —       |
| P5-UI-CMS-UI14 | UI           | CMS        | UI hardening: motion policy                                                                                | [workspace#77][cms-01-14] | yes        | —       |
| P5-UI-CMS-UI15 | UI           | CMS        | UI hardening: command palette                                                                              | [workspace#78][cms-01-15] | yes        | —       |
| P5-UI-CMS      | UI           | CMS        | UI hardening parent Ticket (cms#01): closes when workspace#70–78 are done                                  | [workspace#69][ws-69]     | yes        | —       |
| P5-DEPS-SF     | Dependencies | Storefront | Major upgrades closed out of Dependabot: four GitHub Actions, Vitest 5, `@hookform/resolvers` 7 (ADR 0006) | [workspace#98][sf-57]     |            | —       |

## Backend checklist

- [ ] Confirm AWS topology, environment/secrets and network/storage/mail configuration.
- [ ] Verify DB migration, rollback, API/workers/jobs, health checks, metrics/logging/alerts.
- [ ] Exercise backup/restore and incident/recovery runbooks.
- [ ] Deploy repeatedly to staging and production without secrets in source.

## CMS checklist

- [ ] Configure production build, deployment, environment and Backend API origin.
- [ ] Verify login/session/refresh and Staff/Admin permissions.
- [ ] Smoke-test order, inventory, payment, returns, audit and compliance.
- [ ] Verify API errors are visible and recoverable; no critical production workflow remains mocked.

## Storefront checklist

- [ ] Configure production domain, HTTPS, API origin, cookies and locale.
- [ ] Run browser journeys for catalog, Guest/Customer cart, checkout, payment and order access.
- [ ] Verify SEO, legal policies, loading/empty/error states and responsive behavior.
- [ ] Ensure critical journeys use real APIs, not MSW.

## End-to-end and Operations checklist

- [ ] J0–J9 all pass on staging.
- [ ] Verify oversell, duplicate order/payment/refund, provider recovery and retry behavior.
- [ ] Agree launch scale and measurable load/correctness thresholds; do not treat draft NFRs as SLAs.
- [ ] Close Legal/Accounting/Business gates: erasure/incident/data transfer, invoice/VAT, return policy, retention, website notification, GHN and support ownership.
- [ ] Confirm each gate has an owner and evidence.

## Production go-live checklist

- [ ] P1 complete; P2 complete or approved exception recorded.
- [ ] Backend OpenAPI, generated shared API Contract types and affected consumers are compatible.
- [ ] Production-like E2E, smoke, load/correctness checks pass.
- [ ] AWS deploy/rollback, backup/restore, monitoring and runbooks are ready.
- [ ] Business, Legal, Accounting and Operations gates have evidence.
- [ ] Go-live is explicitly approved by the release owner.

## Release Gates

Living. The conditions outside engineering that must have a person and evidence before go-live ([glossary](../../../../GLOSSARY.md)). Legal and accounting answers take weeks and shape Phase 4 work, so each gate has a deadline Phase, not only the go-live check. The go-live checklist itself is in [Phase 5](#production-go-live-checklist).

Every gate names one person (First Last) and a date. As of 2026-12-01 no person is assigned yet ([Phase 0 decisions map](../../plan/initiatives/phase-0-decisions/issues/06-release-gate-owners.md)).

| Owner               | Confirmation needed                                                                                                                                                        | Decided before | Person       | Deadline |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------ | -------- |
| Legal               | Erasure deadline, incident notification, cross-border data transfer, return policy and website requirements                                                                | Phase 4 starts | _unassigned_ | —        |
| Accounting          | E-invoice/VAT, export data and retention duration for payload/address data                                                                                                 | Phase 4 starts | _unassigned_ | —        |
| Business/Operations | Launch scale, load and availability thresholds (RPO/RTO; draft NFRs are not SLAs), GHN/fallback shipping operation, support ownership, translation key on or off at launch | Phase 3 starts | _unassigned_ | —        |
| Business/Operations | Business and policy content, Ministry of Industry and Trade website notification                                                                                           | Phase 5 starts | _unassigned_ | —        |
| Engineering/Release | AWS, secrets, deploy/migration/rollback, backup/restore, monitoring, email/workers, E2E and approved load/correctness thresholds                                           | Go-live        | _unassigned_ | —        |

[cms-01-14]: ../../plan/tasks/todo/77-motion-policy.md
[cms-01-15]: ../../plan/tasks/todo/78-command-palette.md
[ws-69]: ../../plan/tasks/todo/69-ui-ux-hardening.md
[sf-57]: ../../plan/tasks/todo/98-major-dependency-upgrades.md
