---
status: done
pr: "#95"
blocked-by:
  - 22-root-tickets
---

# Move every open app Ticket to the root

Một phần của [workspace#18](../todo/18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Tách từ [workspace#22](../done/22-root-tickets.md) ngày 2026-12-07: #22 làm công cụ đọc Ticket ở root, Ticket này chuyển Ticket (người dùng chọn tách hai PR, đánh số tiếp từ 25, issue mở thành Ticket riêng).

## Yêu cầu

Phạm vi:

- 69 Ticket chưa `done` (Backend 42, Storefront 19, CMS 8) chuyển về `docs/supporting/plan/tasks/todo/` với số mới từ 25, theo thứ tự app (Backend, CMS, Storefront) rồi số cũ. Frontmatter có `apps`; thân có dòng `Trước đây: be-demo#NN` (hoặc `cms#NN`, `storefront#NN`). Ticket kiểu thư mục thành một file theo ADR 0008 (dùng lại `scripts/migrate-tickets.mjs`). Ticket `done`/`wontfix` ở lại app.
- Effort có `issues/` (CMS 01, 07, 11; Backend 29): mỗi issue chưa xong thành một Ticket, `blocked-by` giữ thứ tự giữa các issue; Ticket cha giữ spec và tài liệu kèm; issue đã xong ở lại `tasks/done/<effort>/issues/` của app, và `## Kết quả` của Ticket cha có một dòng trỏ tới từng issue. (Sửa ngày 2026-12-08 khi làm: bản đầu chỉ giữ một dòng kèm commit, nhưng các dòng Phase của issue đã xong cần một file có `Status: done` để trỏ tới.)
- Trạng thái theo bộ chung: `needs-triage`, `needs-info`, `ready-for-human`, `blocked` thành `todo` (ghi lý do vào Ticket nếu có).
- `blocked-by` trỏ tới Ticket đã chuyển đổi sang tên mới; trỏ tới Ticket `done` ở lại app thì ghi vào dòng `Cross-repo blocked by:`.
- Sửa link tới Ticket cũ (Phase, `plan.md`, ADR, tài liệu và chỉ mục của app) và bảng `docs/supporting/plan/README.md`. Chuyển [workspace#03](../wontfix/03-shared-sync-automation/spec.md) sang `wontfix`.

Tiêu chí hoàn tất:

- [x] `apps/*/docs/supporting/plan/tasks/todo/` rỗng.
- [x] `node scripts/check-docs.mjs` qua; `pnpm docs:check` của Storefront và CMS qua.
- [ ] `node scripts/audit.mjs --strict` qua: còn đỏ vì 5 Ticket 3D của Storefront nằm ngoài kế hoạch từ trước Ticket này; người dùng chọn xử lý ngoài #24, việc này chuyển sang [workspace#18](../todo/18-monorepo-cleanup.md).
- [x] `agent-run` của Storefront thấy Ticket đã chuyển có `apps: [storefront]` (`--check-provider` và test của `readTasks`).

## Kết quả

PR #95. 86 Ticket chuyển về `tasks/todo/` ở root, số 25–110: Backend 44 (25–68), CMS 23 (69–91), Storefront 19 (92–110). Bản kế hoạch ghi 69 Ticket; số tăng vì 14 issue còn mở của các effort CMS 01, 07, 11 và Backend 29 thành Ticket riêng. 13 issue đã xong ở lại `tasks/done/<effort>/issues/` của app.

- Script chuyển là script dùng một lần, chạy từ ngoài repo. Nó dùng `mergeTicket` và `rewriteLinks` của `scripts/migrate-tickets.mjs`: gộp Ticket thư mục, sửa link trong mọi file Markdown được git theo dõi, đổi `blocked-by` sang tên mới và chuyển blocker đã xong sang `Cross-repo blocked by:`.
- Khác với kế hoạch:
  - Issue đã xong giữ lại trong app (lý do ở `## Yêu cầu`).
  - Issue 01 của Backend 29 ghi `in-progress` nhưng đã merge ở be-demo#156, nên được tính là xong.
  - Phase có thêm 5 dòng Work breakdown cho các Ticket mới tách: 27, 28, và Ticket cha 69, 79, 85.
- Lỗi tìm thấy: root `check-docs.mjs` tạo anchor của heading mà bỏ mất chữ trong inline code. Đã sửa, kèm test.
- Còn lại: `audit.mjs --strict` đỏ vì workspace#104–108. Câu chữ trong thân Ticket vẫn nói số cũ (ví dụ "Áp pattern của #07"); dòng `Trước đây` giữ số cũ để tra.
