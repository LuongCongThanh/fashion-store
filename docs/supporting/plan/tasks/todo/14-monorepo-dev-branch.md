---
status: in-progress
pr:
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

- [ ] `git ls-remote --heads origin` chỉ còn `main`, `dev` và branch của PR đang mở vào `dev`.
- [ ] Default branch của `LuongCongThanh/fashion-store` là `dev`.
- [ ] CMS #179 đã đóng.
