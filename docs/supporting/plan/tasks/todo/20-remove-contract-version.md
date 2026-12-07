---
status: ready-for-agent
pr:
blocked-by:
  - 19-root-git-tooling
---

# Remove the Contract Version tooling and the leftover app .github files

Một phần của [workspace#18](18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- Xoá `openapi-version.yml`, `openapi-release.yml` của Backend, `contract-bump.yml` và `scripts/contract-bump.sh` của CMS và Storefront, `next-contract-version.sh` và script chỉ phục vụ chúng.
- `audit.mjs` không còn đọc tag `openapi-v*`.
- Tag và release `openapi-v*` trên GitHub: **chưa quyết** (xoá hay giữ làm lịch sử); người dùng chốt trước khi làm Ticket này. Mặc định giữ.
- `apps/*/.github` còn lại (PR template và Dependabot đã về root ở workspace#19): CODEOWNERS về một bản ở root; issue template của CMS về root; `copilot-instructions.md` và `instructions/` gộp hoặc trỏ tới `AGENTS.md`.

Tiêu chí hoàn tất:

- [ ] `apps/*/.github/workflows/` không còn.
- [ ] `node scripts/audit.mjs --strict` không đọc tag; test của nó qua.
