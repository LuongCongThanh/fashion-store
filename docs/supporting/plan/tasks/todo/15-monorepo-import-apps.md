---
status: in-progress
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

## Kế hoạch

Branch `chore/15-monorepo-import-apps` từ `origin/dev`. Merge bằng **merge commit**, không squash: squash gộp mọi commit đã import thành một.

1. `scripts/import-app.mjs` cho từng repo: be-demo vào `apps/backend` (kèm tag `openapi-v*`), fashion-store-cms vào `apps/cms`, fe-ecommerce-nike-style vào `apps/storefront`.
2. Đường dẫn ở root: link Markdown `../be-demo/` sang `../apps/backend/` (tương tự CMS, Storefront); `audit.mjs`, `check-docs.mjs`, `doctor.mjs` và test của chúng; `e2e/scripts/start.ts`; `mprocs.yaml`; `bootstrap.sh`; file `.code-workspace`; `README.md` và `AGENTS.md` ở mức bố cục.
3. CI: `ci.yml` của mỗi app thành `.github/workflows/ci-<app>.yml` với path filter và `working-directory`; bỏ `pr-*.yml` trong app (root đã có); `e2e.yml` và `workspace.yml` dùng `apps/` thay vì checkout repo cũ.
4. Hook agent của Backend tìm thư mục app bằng `${CLAUDE_PROJECT_DIR:-$PWD}` thay cho `git rev-parse --show-toplevel`.

Kiểm thử: `node --test scripts/*.test.mjs shared/git/*.test.mjs`, `check-docs`, so báo cáo `audit.mjs` với bản polyrepo, `agents:check` của Backend, CI của ba app trên PR.
