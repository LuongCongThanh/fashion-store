# Phase 0 — Business decisions and API contracts

**Goal:** settle business/API blockers and define acceptance before consumers implement against assumptions.

```mermaid
flowchart LR
    CMS["CMS: list call-sites"]
    SF["Storefront: map auth/cart/order APIs"]
    PO["Product/Ops/Legal: decide scope and gates"]
    BE["Backend: define DTOs, permissions, errors"]
    G{"Decision and contract needs have owners/AC?"}
    CMS --> BE
    SF --> BE
    PO --> G
    BE --> G
```

## Work breakdown

| ID | Module | Repo | Work | Ticket | Carry-over |
|---|---|---|---|---|---|
| P0-RET-BE | Returns | Backend | Design the after-delivery rules that be-demo#33 and #34 depend on | [be-demo#52][be-52] | yes |
| P0-ORD-CMS | Orders | CMS | List what the CMS needs from the Tier 1 API contract | [cms#05/07][cms-05-07] | yes |
| P0-CAT-CMS-04 | Catalog | CMS | Decide the Category visibility and product filter contract | [category-e2e/04][cat-04] | yes |
| P0-CAT-CMS-05 | Catalog | CMS | Decide Category management and ordering | [category-e2e/05][cat-05] | yes |
| P0-CAT-CMS-07 | Catalog | CMS | Decide the Category auto-translation lifecycle | [category-e2e/07][cat-07] | yes |
| P0-CAT-CMS-UI | Catalog | CMS | Approve the Product list reference design | [cms#01/07][cms-01-07] | yes |

## Backend checklist

- [ ] Review [cms#05/07 tier1-contract-needs][cms-05-07] and map Tier 1 COD/Back-office needs to existing APIs.
- [ ] Define DTOs, filters, permissions, `allowedActions[]` and error cases; create Tickets for missing APIs.
- [x] Create the Staff COD order Ticket split from [be-demo#33][be-33]: [be-demo#53][be-53].
- [ ] Map Guest cookie, refresh/logout, cart merge, ownership, Customer history and Guest order lookup gaps ([be-demo#30][be-30]).
- [ ] Resolve the return-model mismatch: Backend Staff decision per line vs [storefront#06][sf-06] Buyer whole-order request.
- [ ] Complete the design [be-demo#52][be-52] before be-demo#33 and #34 depend on it.

## CMS checklist

- [ ] Inventory call-sites for Inventory and Orders; record request/response, filters, permissions and error states.
- [ ] Document Staff return/refund actions and required order/line-item states.
- [ ] Separate existing screens from API operations verified against the contract.

## Storefront checklist

- [ ] Map Guest/Customer auth/session, cart merge, ownership, order history and Guest order lookup to current APIs.
- [ ] Record all missing endpoints and acceptance criteria; do not treat MSW coverage as API integration.
- [ ] Document return experience requirements against the selected Backend domain model.

## Product / Operations / Legal / Accounting checklist

- [ ] Confirm launch scale, shipping/GHN operation, AWS target, invoice/VAT, retention and legal questions.
- [ ] Assign an owner, evidence and a deadline to every unresolved Release Gate (see [release gates](../release-gates.md#external-release-gates)).
- [x] Update the P2 wording in [`03-user-stories.md`][stories] to match the release rule (be-demo PR #164).

## Phase exit checklist

- [ ] Tier 1 API requirements and all API gaps have owners.
- [x] The Staff COD order Ticket exists in be-demo ([be-demo#53][be-53]).
- [ ] Return model is decided or an explicit blocking decision has an owner/date.
- [ ] CMS and Storefront have API/call-site mappings for their next Phase.
- [ ] Launch scope and unresolved gates are tracked with evidence required.
- [ ] No consumer implementation assumes an unpublished OpenAPI contract.
- [x] Every Phase 1 and Phase 2 Work Item has a Ticket (no `NEW` left in those Phases).

[cms-05-07]: ../../../cms/docs/plan/tasks/todo/05-three-repo-restructure/issues/07-tier1-contract-needs.md
[cms-01-07]: ../../../cms/docs/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md
[cat-04]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/04-visibility-product-contract.md
[cat-05]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/05-cms-management.md
[cat-07]: ../../../cms/docs/plan/initiatives/category-end-to-end/issues/07-translation-lifecycle.md
[be-30]: ../../../be-demo/docs/plan/tasks/todo/30-buyer-order-access/spec.md
[be-33]: ../../../be-demo/docs/plan/tasks/todo/33-staff-order-operations/spec.md
[be-52]: ../../../be-demo/docs/plan/tasks/todo/52-after-delivery-rules-design/spec.md
[be-53]: ../../../be-demo/docs/plan/tasks/todo/53-staff-cod-order-operations/spec.md
[sf-06]: ../../../fe-ecommerce-nike-style/docs/plan/tasks/todo/06-order-return-lifecycle/spec.md
[stories]: ../../../be-demo/docs/business/03-user-stories.md
