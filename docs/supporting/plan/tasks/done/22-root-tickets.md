---
status: done
pr: "#94"
blocked-by:
  - 21-root-skills
---

# Read workspace Tickets in every tool before the move

Một phần của [workspace#18](../todo/18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Ngày 2026-12-07 người dùng chọn tách việc chuyển Ticket thành hai PR: Ticket này làm công cụ, [workspace#24](../done/24-move-app-tickets.md) chuyển Ticket.

Phạm vi:

- Một bộ trạng thái `todo → ready-for-agent → in-progress → done | wontfix` cho mọi Ticket; bỏ `review`, `needs-info`, `blocked`, `ready-for-human` của Storefront.
- `agent-run` của Storefront đọc Ticket một file ở `docs/supporting/plan/tasks/` của root có `apps` gồm `storefront` (vẫn đọc Ticket còn trong app cho tới #24); Ticket của app khác chỉ dùng để xét `blocked-by`.
- `audit.mjs` tính Ticket ở root theo `apps`; `--strict` báo Ticket ở root sai trạng thái hoặc `apps` lạ.

Tiêu chí hoàn tất:

- [x] Test `agent-run` chạy một Ticket ở root tới PR, và không chạy Ticket của app khác.
- [x] `node scripts/audit.mjs --strict` báo Ticket ở root có trạng thái cũ; test của nó qua.

## Kế hoạch

1. Storefront `agent-run`: `readTasks` đọc thêm Ticket một file ở root (`../../docs/supporting/plan/tasks/`); Ticket có `apps` không gồm `storefront` là `foreign`: không chọn, chỉ góp trạng thái cho `blocked-by`. Guard giữ agent trong thư mục app, nên agent đọc bản chép `.agent-run/<task>/ticket.md` (làm mới trước mỗi lần gọi agent; guard chặn ghi vì đó là `AGENT_TASK_FILE`); runner vẫn ghi vào file thật ở root.
2. Một bộ trạng thái: mở PR giữ `in-progress` (thay `review`); mọi lần dừng ghi `todo` (thay `needs-info`, `blocked`); sau hai lần resume, dòng inbox nói người làm tiếp (thay `ready-for-human`). `check-docs.ts` chỉ nhận bộ mới; Ticket 79 và 80 của Storefront (PR #245, #246 đã merge ở repo cũ) đóng sang `done`.
3. `audit.mjs`: Ticket ở root có `apps` được tính cho app đầu tiên; mục mới "Ticket sai trạng thái hoặc app"; `--strict` thoát 1 khi có.
4. Tài liệu trạng thái của Storefront (`issue-tracker.md`, `runner.md`, `AGENTS.md`).

## Kết quả

- PR #94. Hai tiêu chí đạt: test `agent-run` chạy một Ticket ở root tới PR và không chạy Ticket của app khác; `audit.mjs --strict` báo Ticket ở root có trạng thái cũ (test mới). Storefront `test:tooling` 782/782, root 105/105.
- Tìm thêm: guard chặn agent đọc file ngoài thư mục app bằng lệnh shell, nên agent đọc bản chép của Ticket ở root trong `.agent-run/<task>/`. Ticket 79 và 80 của Storefront còn `review` dù PR đã merge ở repo cũ; đã đóng.
- Việc chuyển Ticket tách sang workspace#24.
