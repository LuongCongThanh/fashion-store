# Phase 1 — Catalog Features

**Goal:** prove the Product lifecycle from CMS authoring through Backend catalog to Storefront display as Features ([features](../features.md): F01–F04), on the foundation built in [Phase 0](phase-0.md).

```mermaid
flowchart LR
    CAT["CMS: create Category"]
    PROD["CMS: create draft Product + assign Category"]
    VAR["CMS: add Variants, SKU, price, images"]
    ACT["CMS: set Product active"]
    BE["Backend: public Catalog API + be-demo#51"]
    SF["Storefront: Home / Category / listing / search / PDP"]
    G{"Product lifecycle and display accepted?"}
    CAT --> PROD --> VAR --> ACT --> BE --> SF --> G
```

The catalog steps for all three applications are in the [catalog workflow checklist](../catalog-flow.md#acceptance-checklist). This Phase proves every item there except Add to Cart.

## Work breakdown

The CMS restructure of Products and Categories ([cms#06][cms-06] 01–08), the contract pin, the Backend e2e gaps and the `e2e/` suite are Phase 0 foundation. This Phase integrates and accepts the catalog Features on them.

| ID | Module | Repo | Work | Ticket | Carry-over |
|---|---|---|---|---|---|
| P1-INV-BE | Inventory | Backend | Record stock movements when an order takes stock | [be-demo#51][be-51] | yes |
| P1-CAT-CMS-ACC | Catalog | CMS | Accept the CMS catalog workflow on the real API, every call-site typed | [cms#07/01][cms-07-01] |  |
| P1-CAT-CMS-HO | Catalog | CMS | Category handoff acceptance across the three repositories | [category-e2e/06][cat-06] | yes |
| P1-CAT-SF | Catalog | Storefront | Accept the SSR catalog routes (storefront#45–48) against the catalog workflow | [storefront#49][sf-49] |  |
| P1-E2E-J0 | E2E | Workspace | J0: browse catalog → PDP → pick colour and size | J0 |  |
| P1-IDN-BE-54 | Identity | Backend | Google login honours a locked account (security) | [be-demo#54][be-54] | yes |
| P1-PRC-BE-55 | Pricing | Backend | Lock Variants in id order when editing Sale Prices (deadlock) | [be-demo#55][be-55] | yes |
| P1-FND-CMS-UI13 | Foundation | CMS | UI hardening: quality gates (screenshot, axe, budget) | [cms#01/13][cms-01-13] | yes |
| P1-CAT-CMS-UI08 | Catalog | CMS | UI hardening: roll the List archetype out | [cms#01/08][cms-01-08] | yes |
| P1-CAT-CMS-UI10 | Catalog | CMS | UI hardening: Product editor reference | [cms#01/10][cms-01-10] | yes |
| P1-CAT-CMS-UI11 | Catalog | CMS | UI hardening: Category tree and size × colour matrix | [cms#01/11][cms-01-11] | yes |

## Backend checklist

- [x] Verify Category/Product lifecycle APIs support `draft`, `active`, `archived` and public visibility rules (be-demo#03–05, #19–24). Evidence: `be-demo/test/storefront/catalog/products.e2e-spec.ts` and `categories.e2e-spec.ts`.
- [x] Publish the missing Contract Version: `openapi-v0.7.1` (2026-12-01).
- [ ] Complete [be-demo#51][be-51] stock movement on order, using the [be-demo#46][be-46] report as context.

## CMS checklist

- [ ] Prove the CMS items of the [catalog workflow checklist](../catalog-flow.md#acceptance-checklist).
- [ ] Complete Category locale/media handoff acceptance ([category-end-to-end][cms-cat]).

## Storefront checklist

- [ ] Prove the Storefront items of the [catalog workflow checklist](../catalog-flow.md#acceptance-checklist).
- [ ] Distinguish CMS-managed Product data from Storefront-managed hero/editorial content.
- [ ] Keep Add to Cart disabled until server cart and availability contract are ready; do not infer stock from the current catalog model.

## Workspace checklist

- [ ] J0 runs green in the nightly `e2e/` suite ([quality gates](../../testing/quality-gates.md)).

## Phase exit checklist

- [ ] The catalog workflow checklist passes, except Add to Cart.
- [ ] Category translation/media/cache behavior has explicit acceptance evidence or an owned blocker.
- [ ] Backend stock movements (be-demo#51) pass correctness tests.
- [ ] J0 passes in the `e2e/` suite.
- [ ] Every Feature of this Phase is Feature Done ([features](../features.md)).
- [ ] Payment and GHN remain planned for Phase 3; they are not Phase 1 exit requirements.

[cms-07-01]: ../../../cms/docs/plan/tasks/todo/07-mvp-api-integration/issues/01-catalog-acceptance.md
[sf-49]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/49-catalog-real-api-acceptance/spec.md
[ws-01]: ../../plan/tasks/todo/01-full-stack-e2e-suite/spec.md
[adr-3]: ../../adr/0003-full-stack-e2e-in-workspace.md
[be-51]: ../../../be-demo/docs/plan/tasks/todo/51-order-stock-movements/spec.md
[be-46]: ../../../be-demo/docs/plan/tasks/done/46-migrate-checkout/spec.md
[cms-cat]: ../../../cms/docs/plan/initiatives/category-end-to-end/map.md
[cat-06]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/06-handoff-acceptance.md
[cms-06]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/spec.md
[cms-06-01]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/01-inventory-baseline.md
[cms-06-02]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/02-naming-boundaries.md
[cms-06-03]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/03-backend-foundation.md
[cms-06-04]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/04-shared-i18n-testing.md
[cms-06-05]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/05-runtime-layout-auth.md
[cms-06-06]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/06-typed-endpoint-proof.md
[cms-06-07]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/07-products-pilot.md
[cms-06-08]: ../../../cms/docs/plan/tasks/todo/06-cms-architecture-design/issues/08-categories-options.md
[be-54]: ../../../be-demo/docs/plan/tasks/todo/54-google-login-lock-check/spec.md
[be-55]: ../../../be-demo/docs/plan/tasks/todo/55-ordered-variant-locks/spec.md
[sf-33]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/33-remove-admin-route-guard/spec.md
[cms-01-01]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/01-reconcile-inventory-baseline.md
[cms-01-02]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/02-shared-formatters.md
[cms-01-08]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/08-list-rollout.md
[cms-01-10]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/10-product-editor-reference.md
[cms-01-11]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/11-tree-matrix.md
[cms-01-13]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/13-quality-gates.md
