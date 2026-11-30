# Catalog workflow: CMS to Storefront

This is the one checklist for a Product going from CMS to Storefront. [Phase 1](phases/phase-1.md) and [Phase 2](phases/phase-2.md) link here instead of repeating it.

The Product is not directly purchased. The Buyer purchases a Variant (size × color) with its own SKU, price and inventory. A Product is `draft` (Nháp), `active` (Đang bán) or `archived` (Ngừng bán); only `active` Products show on the Storefront.

## Current status by step

| Step | Owner | Current evidence/status | To accept |
|---|---|---|---|
| Create Category tree | CMS | Create/edit views and API callers exist; `CategoryForm.vue` covers parent, order and visibility | Verify API contract, root/child, move/sort/hide and consumer behavior |
| Create Product | CMS | Product create form and API caller exist; creation starts as `draft` | Verify real API, validation and permissions |
| Assign Category | CMS | Product form has `categoryId` | Verify correct category association and filtering |
| Add Variants | CMS | Size/color options, SKU and price flows exist | Verify size × color combinations, uniqueness, archive and active-Variant requirement |
| Upload images | CMS | Per-color image UI; presign → external storage → attach key flow exists | Verify presign/storage/API integration and failure/retry behavior |
| Set `active` | CMS | Action exists; requires an active Variant | Verify the `draft` → `active` transition and public catalog visibility |
| Serve public catalog | Backend | Catalog Tickets be-demo#03–05, #19–24 | Verify `draft`/`active`/`archived` and hidden-Category rules and contract |
| Render Product | Storefront | Real API/SSR routes for Home, Category, listing/search and PDP (storefront#45–48) | Acceptance by route, locale, price, images and cache behavior |
| Add to Cart | Storefront + Backend | Backend cart be-demo#26 exists; Storefront Add to Cart disabled | Integrate server cart and ensure unavailable Variants cannot be purchased |

## Storefront display behavior

| Surface | Expected source/behavior |
|---|---|
| Home | Current implementation prefetches the five newest Products. A newly `active` Product appears there only if it falls in that set; hero/editorial content is not CMS-managed. |
| Category page | Resolve Category and fetch its Products; respect visibility and locale contract. |
| Product listing/search | Read the public catalog from Backend; apply URL filters/sort/search and pagination. |
| Product detail (PDP) | Resolve by Product slug; show description, images by color, Variants and prices. |
| Purchase control | Must use Backend cart/availability authority; the catalog model does not include stock, so do not imply stock availability before the API supports it. |

## Acceptance checklist

Phase 1 proves the authoring and display items; Phase 2 adds the cart item and reruns the whole list on the published Contract Version.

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

## Current gaps

- CMS callers and screens are not proof of contract-typed live integration; the API checklist has unverified operations.
- Category locale, translation lifecycle, image fallback/crop and cache invalidation need acceptance.
- Storefront has real catalog reads and SSR, but no complete cross-repository acceptance evidence yet.
- Storefront stock availability is absent from the catalog model; Backend must remain the authority for cart acceptance.
