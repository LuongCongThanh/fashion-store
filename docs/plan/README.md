# Plan của workspace

Chỉ chứa Ticket cho việc nằm trong chính repo này: bộ E2E full-stack trong `e2e/` ([ADR 0003](../adr/0003-full-stack-e2e-in-workspace.md)) và công cụ của workspace. Việc của từng ứng dụng nằm trong `docs/plan/` của ứng dụng đó. Kế hoạch release liên repo nằm ở [business-implementation](../business-implementation/README.md).

Quy ước giống Backend: thư mục `tasks/{todo,done,wontfix}/NN-<slug>/spec.md`, frontmatter `status`, `pr`, `blocked-by`; phụ thuộc sang repo khác ghi ở dòng `Cross-repo blocked by:`.

| # | Ticket | Status |
|---|---|---|
| 01 | [Dựng bộ E2E full-stack và chạy J0](tasks/todo/01-full-stack-e2e-suite/spec.md) | ready-for-agent |
