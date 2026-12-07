---
status: in-progress
pr:
blocked-by:
  - 22-root-tickets
  - 24-move-app-tickets
---

# Rewrite the agent flows for one repository

Một phần của [workspace#18](18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- `docs/agents/` ở root viết lại cho một repo: `workspace.md`, `git-flow.md`, `ticket-flow.md`, `docs-structure.md`. `docs/agents/` của từng app chỉ giữ phần riêng của app và link lên root. Xoá `shared/`.
- `AGENTS.md` ở root và của từng app; quy trình agent và luồng tích hợp API trong kế hoạch release; cập nhật Glossary và định nghĩa Feature Done cho monorepo.
- ADR 0009 `implementation: done`; ghi chú vào các câu bị thay trong ADR 0005 và 0008.
- Đóng [workspace#18](18-monorepo-cleanup.md) cùng PR này.

Tiêu chí hoàn tất:

- [ ] Tài liệu đang dùng và Ticket mới không tạo quy trình đồng bộ, ghim phiên bản API hoặc blocker liên repo. Giữ blocker legacy trong lúc đối chiếu các Ticket app cũ để audit không làm mất phụ thuộc; Ticket mới dùng `blocked-by`. Giữ nguyên báo cáo có ngày, ADR lịch sử, Ticket đã xong và archive app.
- [ ] `node scripts/check-docs.mjs`, `node --test scripts/*.test.mjs` và `node scripts/audit.mjs --strict` qua.

## Kế hoạch

- Chuyển hướng dẫn cấp workspace và flow dùng chung từ `shared/agents/` vào `docs/agents/`; cập nhật các entrypoint theo đường dẫn mới.
- Viết lại `AGENTS.md`, Glossary, ADR và business implementation docs để phản ánh một repo với API Contract tại chỗ.
- Đưa Storefront 3D atelier Tickets 104–108 vào Phase 6 sau MVP theo quyết định của người dùng.
- Xóa tooling polyrepo còn sót trong phạm vi Ticket 18, giữ nguyên cấu hình native riêng của app và không archive repository cũ.
- Chạy docs check, audit, test scripts và kiểm tra diff; ghi nhận kết quả, không commit/push/mở PR.
