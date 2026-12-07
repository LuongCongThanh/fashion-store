---
status: in-progress
pr:
blocked-by:
  - 22-root-tickets
---

# Move every open app Ticket to the root

Một phần của [workspace#18](18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Tách từ [workspace#22](../done/22-root-tickets.md) ngày 2026-12-07: #22 làm công cụ đọc Ticket ở root, Ticket này chuyển Ticket (người dùng chọn tách hai PR, đánh số tiếp từ 25, issue mở thành Ticket riêng).

## Yêu cầu

Phạm vi:

- 69 Ticket chưa `done` (Backend 42, Storefront 19, CMS 8) chuyển về `docs/supporting/plan/tasks/todo/` với số mới từ 25, theo thứ tự app (Backend, CMS, Storefront) rồi số cũ. Frontmatter có `apps`; thân có dòng `Trước đây: be-demo#NN` (hoặc `cms#NN`, `storefront#NN`). Ticket kiểu thư mục thành một file theo ADR 0008 (dùng lại `scripts/migrate-tickets.mjs`). Ticket `done`/`wontfix` ở lại app.
- Effort có `issues/` (CMS 01, 07, 11; Backend 29): mỗi issue chưa xong thành một Ticket, `blocked-by` giữ thứ tự giữa các issue; Ticket cha giữ spec và tài liệu kèm; issue đã xong ở lại `tasks/done/<effort>/issues/` của app, và `## Kết quả` của Ticket cha có một dòng trỏ tới từng issue. (Sửa ngày 2026-12-08 khi làm: bản đầu chỉ giữ một dòng kèm commit, nhưng các dòng Phase của issue đã xong cần một file có `Status: done` để trỏ tới.)
- Trạng thái theo bộ chung: `needs-triage`, `needs-info`, `ready-for-human`, `blocked` thành `todo` (ghi lý do vào Ticket nếu có).
- `blocked-by` trỏ tới Ticket đã chuyển đổi sang tên mới; trỏ tới Ticket `done` ở lại app thì ghi vào dòng `Cross-repo blocked by:`.
- Sửa link tới Ticket cũ (Phase, `plan.md`, ADR, tài liệu và chỉ mục của app) và bảng `docs/supporting/plan/README.md`. Chuyển [workspace#03](../wontfix/03-shared-sync-automation/spec.md) sang `wontfix`.

Tiêu chí hoàn tất:

- [ ] `apps/*/docs/supporting/plan/tasks/todo/` rỗng.
- [ ] `node scripts/audit.mjs --strict` và `node scripts/check-docs.mjs` qua; `pnpm docs:check` của Storefront và CMS qua.
- [ ] `agent-run` của Storefront thấy Ticket đã chuyển có `apps: [storefront]` (`--check-provider` và test của `readTasks`).
