---
status: ready-for-agent
pr:
blocked-by:
  - 20-remove-contract-version
---

# Install the skills once at the root

Một phần của [workspace#18](18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- Skill dùng chung (danh sách cũ ở `shared/skills.txt`) cài một lần ở root cho mọi agent (`.claude/skills`, `.agents/skills`, `.github/skills`); xoá các bản trùng ở `apps/*`. Skill chỉ một app dùng ở lại app đó.
- Backend: `agents:sync`/`agents:check` (`sync-agent-configs.mjs`) kiểm đúng bố cục mới, kể cả checkout Windows không symlink.
- Storefront: `agent-run` lấy `apps/storefront` làm thư mục app thay vì git root và đọc `.claude/agent-guard.json` đúng chỗ; sửa luôn `codex.test.ts` đang hỏng trên macOS nếu cùng nguyên nhân.

Tiêu chí hoàn tất:

- [ ] Mỗi skill dùng chung chỉ có một bản trong repo (theo từng agent).
- [ ] `pnpm --filter backend agents:check` và `test:tooling` của Storefront qua trên Linux và Windows.
