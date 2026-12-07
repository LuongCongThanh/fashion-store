---
status: todo
pr:
blocked-by:
  - 111-lean-ci
---

# One link checker for the whole monorepo

Phần còn lại của Q6/Q15 trong [workspace#111](111-lean-ci.md). Ở Ticket đó, `check-docs.mjs` ở root đã thay lychee của Backend. CMS và Storefront vẫn kiểm link bằng `docs:check` riêng, vì `check-docs.mjs` đọc doc của CMS thì báo 42 link gãy, phần lớn trỏ sang repo cũ (`be-demo`, `fe-ecommerce-nike-style`, `fashion-store-cms`).

## Yêu cầu

Phạm vi:

- Sửa các link trỏ sang repo cũ trong doc của CMS (và một link anchor của Storefront) thành đường dẫn trong monorepo, hoặc bỏ link khi đích không còn.
- `check-docs.mjs` đọc Markdown của cả ba app (`CHECKED_APPS`).
- Bỏ phần kiểm link khỏi `docs:check` của CMS và Storefront. Storefront giữ phần kiểm đường dẫn code, thư mục Ticket và format.

Tiêu chí hoàn tất:

- [ ] `node scripts/check-docs.mjs` qua với cả ba app.
- [ ] `docs:check` của CMS và Storefront không còn kiểm link.
