---
status: ready-for-agent
pr:
blocked-by:
  - 21-root-skills
---

# Move every open app Ticket to the root

Một phần của [workspace#18](18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- 71 Ticket chưa `done` (Backend 42, Storefront 21, CMS 8) chuyển về `docs/supporting/plan/tasks/` với số mới, frontmatter có `apps`, và dòng `Trước đây: <repo>#NN`. Ticket kiểu thư mục thành một file (ADR 0008). Ticket `done`/`wontfix` ở lại app.
- Một bộ trạng thái `todo → ready-for-agent → in-progress → done | wontfix`; bỏ `review`, `needs-info`, `blocked`, `ready-for-human` của Storefront và `Status:` của CMS.
- Sửa link tới Ticket cũ (Phase, `plan.md`, ADR, tài liệu app) và bảng `docs/supporting/plan/README.md`.
- `audit.mjs` đọc bố cục mới. Chuyển [workspace#03](03-shared-sync-automation/spec.md) sang `wontfix`.

Tiêu chí hoàn tất:

- [ ] `apps/*/docs/supporting/plan/tasks/todo/` rỗng.
- [ ] `node scripts/audit.mjs --strict` và `node scripts/check-docs.mjs` qua.
