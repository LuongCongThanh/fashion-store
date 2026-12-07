---
status: ready-for-agent
pr:
blocked-by:
  - 14-monorepo-dev-branch
---

# Import the Backend, CMS and Storefront histories into apps/

Cross-repo blocked by: —

Bước 1 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md). Work Item `P0-MONO-IMPORT` trong [Phase 0](../../../business-implementation/phases/phase-0.md).

## Yêu cầu

Đưa ba app vào `apps/backend`, `apps/cms`, `apps/storefront` và giữ lịch sử của chúng. Mỗi app vẫn dùng package manager hiện tại của nó (npm hoặc pnpm).

Phạm vi:

- Một script trong `scripts/` chạy `git filter-repo --to-subdirectory-filter apps/<app>` trên một bản clone tạm của nhánh `dev` của mỗi repo, rồi merge vào bằng `--allow-unrelated-histories`.
- `--message-callback` viết lại `(#N)` trong commit message thành `(LuongCongThanh/<repo>#N)`.
- Tag và merge commit phát hành chỉ có trên `main` không mang theo.
- Bỏ `be-demo/`, `cms/`, `fe-ecommerce-nike-style/` khỏi `.gitignore`; sửa đường dẫn trong `mprocs.yaml`, `e2e/` và tài liệu chạy local.
- CI của từng app chạy từ `apps/<app>` với path filter. Workflow `pr-*` chỉ cần một bản ở root.
- Code freeze ở ba repo cũ từ lúc chạy script tới lúc PR merge.

Ngoài phạm vi: pnpm workspace (workspace#16), Nx (workspace#17), archive repo cũ (workspace#18).

Tiêu chí hoàn tất:

- [ ] `git log --oneline -- apps/backend | wc -l` ≥ số commit trên `dev` của be-demo lúc import; tương tự cho CMS và Storefront.
- [ ] `git blame` trên một file của mỗi app trả về tác giả và ngày gốc.
- [ ] CI của cả ba app xanh trong monorepo.
- [ ] `mprocs` chạy được ba app từ `apps/*`.
