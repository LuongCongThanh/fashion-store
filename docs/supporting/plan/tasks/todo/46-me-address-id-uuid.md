---
status: todo
pr:
apps: [backend]
blocked-by: []
---

# `addressId` không phải UUID trả 404 hoặc 400, không phải 500

Trước đây: be-demo#74.

## Yêu cầu

**Nguồn:** phát hiện ở ticket [62](../../../../../apps/backend/docs/supporting/plan/tasks/done/62-identity-e2e-gaps/spec.md); cùng loại lỗi với [44](44-cart-item-id-uuid.md) và [45](45-inventory-id-uuid.md).

**Lỗi:** `PATCH /me/addresses/not-a-uuid` và `DELETE /me/addresses/not-a-uuid` trả 500: `me.controller.ts` không có `ParseUUIDPipe` cho `addressId`.

**Việc cần làm:** thêm `ParseUUIDPipe` (hoặc map lỗi định dạng thành 404 theo quy ước API), cập nhật contract nếu response đổi. Bỏ `it.skip` của case "an addressId that is not a UUID…" trong `test/storefront/auth/me-addresses.e2e-spec.ts`. Nên làm một lần cùng 72, 73 và rà mọi controller còn thiếu `ParseUUIDPipe`.

### Tiêu chí nghiệm thu

- [ ] Case e2e trên đạt; `pnpm run lint`, `typecheck`, `test`, `test:e2e` đạt.
