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

The catalog steps for all three applications are in the [catalog workflow checklist](#acceptance-checklist). This Phase proves every item there except Add to Cart.

## Work breakdown

The CMS restructure of Products and Categories ([cms#06][cms-06] 01–08), the contract pin, the Backend e2e gaps and the `e2e/` suite are Phase 0 foundation. This Phase integrates and accepts the catalog Features on them.

| ID              | Module     | Repo       | Work                                                                                                      | Ticket                    | Carry-over | Feature  |
| --------------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------- | ------------------------- | ---------- | -------- |
| P1-INV-BE       | Inventory  | Backend    | Record stock movements when an order takes stock                                                          | [workspace#36][be-51]     | yes        | F09      |
| P1-CAT-CMS-ACC  | Catalog    | CMS        | Accept the CMS catalog workflow on the real API, every call-site typed                                    | [workspace#80][cms-07-01] |            | F01, F02 |
| P1-CAT-CMS-HO   | Catalog    | CMS        | Category handoff acceptance across the three applications                                                 | [category-e2e/06][cat-06] | yes        | F01      |
| P1-CAT-SF       | Catalog    | Storefront | Accept the SSR catalog routes (storefront#45–48) against the catalog workflow                             | [workspace#93][sf-49]     |            | F03, F04 |
| P1-E2E-J0       | E2E        | Workspace  | J0: browse catalog → PDP → pick colour and size                                                           | J0                        |            | F04      |
| P1-CAT-BE-76    | Catalog    | Backend    | Each colour keeps its own primary image: drop the old one-primary-per-Product index (found by be-demo#64) | [workspace#47][be-76]     |            | F02      |
| P1-PRC-BE-55    | Pricing    | Backend    | Lock Variants in id order when editing Sale Prices (deadlock)                                             | [workspace#38][be-55]     | yes        | F03      |
| P1-FND-CMS-UI13 | Foundation | CMS        | UI hardening: quality gates (screenshot, axe, budget)                                                     | [workspace#76][cms-01-13] | yes        | —        |
| P1-CAT-CMS-UI08 | Catalog    | CMS        | UI hardening: roll the List archetype out                                                                 | [workspace#71][cms-01-08] | yes        | —        |
| P1-CAT-CMS-UI10 | Catalog    | CMS        | UI hardening: Product editor reference                                                                    | [workspace#73][cms-01-10] | yes        | —        |
| P1-CAT-CMS-UI11 | Catalog    | CMS        | UI hardening: Category tree and size × colour matrix                                                      | [workspace#74][cms-01-11] | yes        | —        |

## Backend checklist

- [x] Verify Category/Product lifecycle APIs support `draft`, `active`, `archived` and public visibility rules (be-demo#03–05, #19–24). Evidence: `be-demo/test/storefront/catalog/products.e2e-spec.ts` and `categories.e2e-spec.ts`.
- [x] Historical pre-monorepo step: published the missing Contract Version `openapi-v0.7.1` (2026-12-01).
- [ ] Complete [workspace#36][be-51] stock movement on order, using the [be-demo#46][be-46] report as context.

## CMS checklist

- [ ] Prove the CMS items of the [catalog workflow checklist](#acceptance-checklist).
- [ ] Complete Category locale/media handoff acceptance ([category-end-to-end][cms-cat]).

## Storefront checklist

- [ ] Prove the Storefront items of the [catalog workflow checklist](#acceptance-checklist).
- [ ] Distinguish CMS-managed Product data from Storefront-managed hero/editorial content.
- [ ] Keep Add to Cart disabled until server cart and availability contract are ready; do not infer stock from the current catalog model.

## Workspace checklist

- [ ] J0 runs green in the nightly `e2e/` suite ([quality gates](../../../canonical/testing/quality-gates.md)).

## Phase exit checklist

- [ ] The catalog workflow checklist passes, except Add to Cart.
- [ ] Category translation/media/cache behavior has explicit acceptance evidence or an owned blocker.
- [ ] Backend stock movements (be-demo#51) pass correctness tests.
- [ ] J0 passes in the `e2e/` suite.
- [ ] Every Feature of this Phase is Feature Done ([features](../features.md)).
- [ ] Payment and GHN remain planned for Phase 3; they are not Phase 1 exit requirements.

## Catalog workflow

This is the one checklist for a Product going from CMS to Storefront. Phase 1 proves it; [Phase 2](phase-2.md) reruns it on the published contract.

The Product is not directly purchased. The Buyer purchases a Variant (size × color) with its own SKU, price and inventory. A Product is `draft` (Nháp), `active` (Đang bán) or `archived` (Ngừng bán); only `active` Products show on the Storefront.

### Current status by step

| Step                 | Owner                | Current evidence/status                                                                         | To accept                                                                            |
| -------------------- | -------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Create Category tree | CMS                  | Create/edit views and API callers exist; `CategoryForm.vue` covers parent, order and visibility | Verify API contract, root/child, move/sort/hide and consumer behavior                |
| Create Product       | CMS                  | Product create form and API caller exist; creation starts as `draft`                            | Verify real API, validation and permissions                                          |
| Assign Category      | CMS                  | Product form has `categoryId`                                                                   | Verify correct category association and filtering                                    |
| Add Variants         | CMS                  | Size/color options, SKU and price flows exist                                                   | Verify size × color combinations, uniqueness, archive and active-Variant requirement |
| Upload images        | CMS                  | Per-color image UI; presign → external storage → attach key flow exists                         | Verify presign/storage/API integration and failure/retry behavior                    |
| Set `active`         | CMS                  | Action exists; requires an active Variant                                                       | Verify the `draft` → `active` transition and public catalog visibility               |
| Serve public catalog | Backend              | Catalog Tickets be-demo#03–05, #19–24                                                           | Verify `draft`/`active`/`archived` and hidden-Category rules and contract            |
| Render Product       | Storefront           | Real API/SSR routes for Home, Category, listing/search and PDP (storefront#45–48)               | Acceptance by route, locale, price, images and cache behavior                        |
| Add to Cart          | Storefront + Backend | Backend cart be-demo#26 exists; Storefront Add to Cart disabled                                 | Integrate server cart and ensure unavailable Variants cannot be purchased            |

### Storefront display behavior

| Surface                | Expected source/behavior                                                                                                                                                    |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home                   | Current implementation prefetches the five newest Products. A newly `active` Product appears there only if it falls in that set; hero/editorial content is not CMS-managed. |
| Category page          | Resolve Category and fetch its Products; respect visibility and locale contract.                                                                                            |
| Product listing/search | Read the public catalog from Backend; apply URL filters/sort/search and pagination.                                                                                         |
| Product detail (PDP)   | Resolve by Product slug; show description, images by color, Variants and prices.                                                                                            |
| Purchase control       | Must use Backend cart/availability authority; the catalog model does not include stock, so do not imply stock availability before the API supports it.                      |

### Acceptance checklist

Phase 1 proves the authoring and display items; Phase 2 adds the cart item and reruns the whole list with the shared API Contract types.

- [ ] In CMS create a root Category and a child Category; edit order/visibility, move/hide, and verify behavior.
- [ ] Create a Product as `draft`, assign a Category and enter the product information.
- [ ] Create valid size × color Variants with unique SKUs and prices; verify validation and archive/unarchive.
- [ ] Upload images and associate them with the intended colors; verify presign → storage → attach, retry and primary image behavior.
- [ ] Set the Product `active`; test the active-Variant requirement and permission/error states.
- [ ] Verify `draft`, `archived` Products and hidden Categories are not exposed publicly.
- [ ] Verify Storefront Home (five newest Products), Category listing, listing/search/filter/sort, and PDP by slug.
- [ ] Verify image/color, price/SalePrice, locale, breadcrumb and related Products.
- [ ] Verify cache/revalidation behavior after CMS changes.
- [ ] Verify Category translation/media/cache behavior, or record an owned blocker.
- [ ] Each Product/Category/options/image CMS call-site has typed API/test evidence or a named blocker (cms#06 issues 06–08).
- [ ] Connect Add to Cart only after the server-cart contract and availability behavior are ready (Phase 2).

### Current gaps

- CMS callers and screens are not proof of contract-typed live integration; the API checklist has unverified operations.
- Category locale, translation lifecycle, image fallback/crop and cache invalidation need acceptance.
- Storefront has real catalog reads and SSR, but no complete cross-application acceptance evidence yet.
- Storefront stock availability is absent from the catalog model; Backend must remain the authority for cart acceptance.

[cms-07-01]: ../../plan/tasks/todo/80-catalog-acceptance.md
[sf-49]: ../../plan/tasks/todo/93-catalog-real-api-acceptance.md
[ws-01]: ../../plan/tasks/done/01-full-stack-e2e-suite/spec.md
[adr-3]: ../../../canonical/adr/0003-full-stack-e2e-in-workspace.md
[be-51]: ../../plan/tasks/todo/36-order-stock-movements.md
[be-46]: ../../../../apps/backend/docs/supporting/plan/tasks/done/46-migrate-checkout/spec.md
[cms-cat]: ../../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/map.md
[cat-06]: ../../../../apps/cms/docs/supporting/plan/initiatives/category-end-to-end/issues/06-handoff-acceptance.md
[cms-06]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/spec.md
[cms-06-01]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/01-inventory-baseline.md
[cms-06-02]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/02-naming-boundaries.md
[cms-06-03]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/03-backend-foundation.md
[cms-06-04]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/04-shared-i18n-testing.md
[cms-06-05]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/05-runtime-layout-auth.md
[cms-06-06]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/06-typed-endpoint-proof.md
[cms-06-07]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/07-products-pilot.md
[cms-06-08]: ../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/issues/08-categories-options.md
[be-55]: ../../plan/tasks/todo/38-ordered-variant-locks.md
[be-76]: ../../plan/tasks/todo/47-drop-one-primary-per-product-index.md
[sf-33]: ../../../../apps/storefront/docs/supporting/plan/tasks/done/33-remove-admin-route-guard/spec.md
[cms-01-01]: ../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/01-reconcile-inventory-baseline.md
[cms-01-02]: ../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/02-shared-formatters.md
[cms-01-08]: ../../plan/tasks/todo/71-list-rollout.md
[cms-01-10]: ../../plan/tasks/todo/73-product-editor-reference.md
[cms-01-11]: ../../plan/tasks/todo/74-tree-matrix.md
[cms-01-13]: ../../plan/tasks/todo/76-quality-gates.md
