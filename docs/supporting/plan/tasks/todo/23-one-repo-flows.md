---
status: ready-for-agent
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
- `AGENTS.md` ở root và của từng app; mục Feature Done và các câu về Contract Version trong `business-implementation/`; GLOSSARY bỏ Contract Version, Sync PR, Cross-repo blocker và định nghĩa lại Feature Done.
- ADR 0009 `implementation: done`; ghi chú vào các câu bị thay trong ADR 0005 và 0008.
- Đóng [workspace#18](18-monorepo-cleanup.md) cùng PR này.

Tiêu chí hoàn tất:

- [ ] `rg -l "sync.sh|Contract Version|Sync PR|Cross-repo blocked" --glob '!docs/canonical/adr/**'` không trả về file nào, trừ báo cáo có ngày.
- [ ] `node scripts/check-docs.mjs`, `node --test scripts/*.test.mjs` và `node scripts/audit.mjs --strict` qua.
