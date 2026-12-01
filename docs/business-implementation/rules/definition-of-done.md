# Definition of done

Decided on 2026-12-01. **Feature**, **Feature Done** and **Foundation Work Item** are defined in the [glossary](../../../GLOSSARY.md). This page gives the checks.

## Feature Done

A Feature is Feature Done only when all three hold. A Ticket done in one repository never makes a Feature done.

1. **Backend:** the API is in a published Contract Version, with e2e tests for the happy path, permissions, validation errors and the concurrency or idempotency cases its business rules name.
2. **Each application that exposes it (CMS, Storefront):**
   - pins that Contract Version;
   - calls the endpoints through the generated contract types, with no hand-written path or response cast;
   - uses no MSW or mock data in the shipped code path;
   - has tests for its loading, empty, error and permission states.
3. **Full stack:** its journey (`J0`–`J9`) passes in `e2e/` against the real Backend, when the Feature has one.

The Features and their state are in [features](../features.md).

## Foundation

A Foundation Work Item changes nothing a person can see, and names the Features it unblocks ([foundations](../foundations.md)).

- **Belongs in Phase 0:** CI, test infrastructure, contract pin, typed HTTP boundary, structure, runtime, mock boundary, Node version.
- **CMS modules:** a module is restructured in Phase 0 only when its Backend API is already published (Products, Categories, accounts and roles, Vouchers). The others are restructured just before they are integrated, so no screen is rewritten twice.
- **Not a foundation:** anything visible. CMS UI hardening is polish: it runs in the Phase of its screen and does not gate Feature Done. The exceptions are UI01 and UI02, which are shared infrastructure.

## Phase complete

A Phase is complete when every Work Item in it is done, Carry-over included, **and** its exit checklist is checked with evidence. Work Items at 100% are not enough on their own.
