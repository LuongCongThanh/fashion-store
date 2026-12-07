---
status: in-progress
pr:
blocked-by:
  - 17-monorepo-nx-api-contract
---

# Move the shared Git tooling to the root and drop the sync

Một phần của [workspace#18](18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- `shared/git/` (`git-policy.mjs` và test, `check-pr-body.sh`, `check-pr-command.mjs` và test, PR template, workflow kiểm PR) chuyển về `scripts/` và `.github/` ở root. Commitlint, hook husky, `pr-title.yml`, `pr-body.yml`, `workspace.yml` và hook PreToolUse của agent trỏ vào chỗ mới.
- Xoá bản chép trong `apps/*/scripts` (`git-policy.mjs`, `check-pr-*`) và các script `git-policy:test` của app; test policy chạy một lần ở root.
- Xoá `scripts/sync.sh`, `shared/skills.txt`, `shared/git/sync-pr-body.md`.
- Dependabot: một `.github/dependabot.yml` ở root (một entry npm cho `/`, một entry github-actions), gộp `dependabot.be-demo.yml`; xoá `apps/*/.github/dependabot.yml`.

Tiêu chí hoàn tất:

- [ ] `rg -l "shared/git|sync.sh" --glob '!docs/**' --glob '!**/docs/**'` không trả về file nào.
- [ ] Commit có AI attribution bị chặn ở `commit-msg` và ở CI; `gh pr create` với body sai bị hook chặn.
- [ ] `node --test "scripts/*.test.mjs"` qua.
