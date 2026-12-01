# Plan của workspace

Chỉ chứa Ticket cho việc nằm trong chính repo này, cùng Initiative điều phối quyết định liên repo (bảng cuối trang): bộ E2E full-stack trong `e2e/` ([ADR 0003](../adr/0003-full-stack-e2e-in-workspace.md)) và công cụ của workspace. Việc của từng ứng dụng nằm trong `docs/plan/` của ứng dụng đó. Kế hoạch release liên repo nằm ở [business-implementation](../business-implementation/README.md).

Quy ước giống Backend: thư mục `tasks/{todo,done,wontfix}/NN-<slug>/spec.md`, frontmatter `status`, `pr`, `blocked-by`; phụ thuộc sang repo khác ghi ở dòng `Cross-repo blocked by:`.

| # | Ticket | Status |
|---|---|---|
| 01 | [Dựng bộ E2E full-stack và chạy J0](tasks/todo/01-full-stack-e2e-suite/spec.md) | ready-for-agent |
| 02 | [Test cho `scripts/audit.mjs`, chạy cả trên Windows](tasks/todo/02-audit-tests/spec.md) | todo |
| 03 | [Tự mở PR sync khi `shared/` đổi, và một nguồn cho check bắt buộc](tasks/todo/03-shared-sync-automation/spec.md) | todo |
| 04 | [Tài liệu agent dùng chung: Ticket, PR, job CI](tasks/todo/04-shared-agent-docs/spec.md) | todo |
| 05 | [`docs:check` cho workspace chạy được ở máy local](tasks/todo/05-workspace-docs-check/spec.md) | todo |
| 06 | [`scripts/doctor` kiểm môi trường máy dev](tasks/todo/06-doctor/spec.md) | todo |

## Initiative

| Initiative | Status |
|---|---|
| [Phase 0 không còn việc phải quyết](initiatives/phase-0-decisions/map.md): map Wayfinder cho các quyết định Phase 0 cần, khác với Ticket thực thi | open |
