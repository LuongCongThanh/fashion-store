---
status: todo
pr:
apps: [backend]
blocked-by: []
---

# Giỏ từ chối Biến thể của Sản phẩm không đang bán

Trước đây: be-demo#70.

## Yêu cầu

**Nguồn:** BR-CAT-07 (chỉ Sản phẩm `ACTIVE` hiện và mua được). Phát hiện ở ticket [59](../../../../../apps/backend/docs/supporting/plan/tasks/done/59-cart-e2e/spec.md).

**Lỗi:** `POST /cart/items` với Biến thể `ACTIVE` của Sản phẩm `DRAFT` trả 201 và thêm dòng vào giỏ; kỳ vọng 404 như Biến thể `ARCHIVED`. `CartService.addItem` chỉ kiểm `variant.status`.

**Việc cần làm:** điều kiện "mua được" của Biến thể gồm cả trạng thái Sản phẩm (trong `CatalogService.getVariantSummaries` hoặc nơi giỏ hỏi). Kiểm cả gộp giỏ (`Variant unavailable`). Bỏ `it.skip` của case "availability…" trong `test/storefront/cart/cart.e2e-spec.ts`.

### Tiêu chí nghiệm thu

- [ ] Case e2e trên đạt; `pnpm run lint`, `typecheck`, `test`, `test:e2e` đạt.
