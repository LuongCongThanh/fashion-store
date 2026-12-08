---
status: todo
pr:
apps: [cms]
blocked-by:
  - 61-two-fixed-roles
---

# Remove custom role screens and use the two fixed roles

Trước đây: cms#12.

Phối hợp thay đổi Backend ở [workspace#61](61-two-fixed-roles.md) trong cùng workspace PR: khi API Contract bỏ các path Vai trò, typecheck sẽ chỉ ra các call-site và màn hình CMS cần gỡ hoặc cập nhật.

## Yêu cầu

**Vấn đề.** Backend bỏ Vai trò tuỳ biến theo ADR 0022 của be-demo: chỉ còn Admin và Quản lý shop, không còn 9 route `/admin/permissions`, `/admin/roles*`, `/admin/internal-accounts/:accountId/roles*`. CMS vẫn có module `roles` (danh sách, tạo, sửa Vai trò) và `InternalAccountRoles.vue` (gán Vai trò cho Tài khoản nội bộ).

**Phạm vi.**

- [ ] Xoá `src/modules/roles/` cùng route `roles`, `roles/new`, `roles/:id/edit` và mục menu tương ứng.
- [ ] Xoá `src/modules/accounts/lib/components/InternalAccountRoles.vue` và mọi chỗ gọi API gán Vai trò.
- [ ] Màn hình Tài khoản nội bộ hiện Vai trò là nhãn cố định "Admin" hoặc "Quản lý shop" (vi) / "Admin" hoặc "Shop manager" (en).
- [ ] Menu và nút vẫn ẩn hoặc khoá theo `permissions` Backend trả về; CMS không tự suy Quyền từ Vai trò.
- [ ] `GLOSSARY.md` của CMS: mục **Access token** bỏ `roles[]`, ghi Tài khoản nội bộ có một Vai trò cố định.
- [ ] Test: không còn route `roles*` (truy cập trực tiếp về trang 404); menu của Quản lý shop không có mục Admin-only.

**Ngoài phạm vi.** Lời mời (Ticket 14), header đăng nhập và `/me` (Ticket 15).

**Tiêu chí hoàn tất.**

- [ ] Consumer CMS typecheck xanh sau khi API Contract bỏ các path Vai trò; Backend và CMS thay đổi được merge cùng nhau.
- [ ] `pnpm run lint`, `typecheck`, `test`, `docs:check` đạt.
- [ ] Kiểm trên trình duyệt: vi + en, sáng + tối, đăng nhập bằng Admin và Quản lý shop.
