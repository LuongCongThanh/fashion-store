---
status: done
pr: "#82"
blocked-by: []
---

# Give the workspace a dev branch before it becomes the monorepo

Cross-repo blocked by: —

Bước 0 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md). Work Item `P0-MONO-DEV` trong [Phase 0](../../../business-implementation/phases/phase-0.md).

## Yêu cầu

Repo `fashion-store` hiện chỉ có `main`. Monorepo cần cặp `dev`/`main` như các app (Q9, Q21 của ADR 0009).

Phạm vi:

- Mỗi branch remote đang treo được merge, retarget sang `dev` hoặc xoá, theo quyết định của người dùng cho từng branch. Branch làm base của PR khác thì retarget PR phụ thuộc trước khi merge.
- Tạo `dev` từ `main`, đặt `dev` làm default branch, bật bảo vệ branch cho `dev` và `main` với required check như các app. Đây là việc **chỉ người** làm (đổi cấu hình bảo vệ branch).
- Đóng CMS #179 (Dependabot), kèm comment trỏ tới ADR 0009.
- Sửa mục workspace trong `shared/agents/git-flow.md`: workspace có `dev`, PR vào `dev`.

Ngoài phạm vi: chuyển code app vào repo (workspace#15).

Tiêu chí hoàn tất:

- [x] `git ls-remote --heads origin` chỉ còn `main`, `dev` và branch của PR đang mở vào `dev`.
- [x] Default branch của `LuongCongThanh/fashion-store` là `dev`.
- [x] CMS #179 đã đóng.

## Kết quả

Xong ngày 2026-12-07, PR #82.

- Branch remote: `docs/08-docs-canonical-supporting-move`, `docs/identity-adr-0022-work-items`, `fix/audit-windows-paths` đã bị xoá sau khi merge; `docs/business-implementation-release-plan` (#5) và `docs/product-offerings-update` (#61, đóng không merge) đã xoá. Ba ghi chú `research/*` vào `main` qua #81 rồi xoá branch. Còn lại `main`, `dev`.
- `dev` tạo từ `main` ở `2b3617d`; người dùng đặt `dev` làm default branch.
- CMS #179 đã đóng, kèm comment trỏ tới ADR 0009.
- `git-flow.md` mục workspace ghi `dev`/`main`; workflow `Workspace` chạy khi push vào `dev`.
- Khác kế hoạch: lúc kiểm (2026-12-07), `dev` chưa có bảo vệ branch và `main` chỉ bắt buộc `conventional-title`. Người dùng cần bật đủ theo `git-flow.md` mục 10.
