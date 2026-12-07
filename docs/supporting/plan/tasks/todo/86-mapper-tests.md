---
status: todo
pr:
apps: [cms]
blocked-by: []
---

# Test cho mapper chưa có spec

Trước đây: cms#11 issue 05 (trạng thái cũ `needs-triage`), một phần của [85-docs-normalization](85-docs-normalization.md).

## Yêu cầu

**What to build:** Mỗi `lib/api/<entity>.mapper.ts` có spec cạnh nó, theo [ADR 0005](../../../../../apps/cms/docs/canonical/adr/0005-backend-code-in-owning-module.md) và [luồng dữ liệu](../../../../../apps/cms/docs/canonical/architecture/data-flow.md#dto-không-đi-ra-khỏi-libapi). Hiện chỉ `auth.mapper.ts` có `auth.mapper.spec.ts`. Issue này sửa code, nằm ngoài phạm vi docs của Ticket 11; triage quyết định giữ ở đây hay chuyển sang Ticket riêng.

Bảy mapper chưa có spec (đối chiếu `src/` ngày 07/12/2026):

- [ ] `src/modules/accounts/lib/api/internalAccount.mapper.ts`
- [ ] `src/modules/categories/lib/api/category.mapper.ts`
- [ ] `src/modules/colors/lib/api/color.mapper.ts`
- [ ] `src/modules/products/lib/api/product.mapper.ts`
- [ ] `src/modules/roles/lib/api/role.mapper.ts`
- [ ] `src/modules/sizes/lib/api/size.mapper.ts`
- [ ] `src/modules/vouchers/lib/api/voucher.mapper.ts`

Khi xong: đổi `implementation` của ADR 0005 thành `done` và bỏ ghi chú "mới có `auth.mapper.spec.ts`" ở `data-flow.md`.
