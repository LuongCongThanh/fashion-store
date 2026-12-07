---
status: done
pr: "#89"
blocked-by:
  - 17-monorepo-nx-api-contract
---

# Move the shared Git tooling to the root and drop the sync

Một phần của [workspace#18](../todo/18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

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

## Kế hoạch

1. `git mv` `git-policy.mjs`, `check-pr-body.sh`, `check-pr-command.mjs` và test của chúng từ `shared/git/` sang `scripts/`; PR template sang `.github/`. Commitlint, hook husky ở root, `pr-title.yml`, `pr-body.yml`, `workspace.yml` và hook PreToolUse trỏ vào đó.
2. `pr-body.yml` chạy trên `pull_request` của repo này (trước đây chỉ có `workflow_call`, nên body PR của monorepo không được kiểm trên CI).
3. Xoá bản chép trong `apps/*` (`scripts/git-policy*`, `scripts/check-pr-*`, `commitlint.config.mjs`, `.husky/`, PR template, `dependabot.yml`), script `git-policy:test` và `prepare` cùng devDependency husky/commitlint của app; hook PR của Backend, `.claude/settings.json` của CMS và Storefront trỏ lên root.
4. Một `.github/dependabot.yml` ở root: npm và github-actions cho `/`, Docker cho `apps/backend`, Compose cho `/` và `apps/backend`.
5. Xoá `scripts/sync.sh`, `shared/skills.txt`, phần còn lại của `shared/git/`; sửa các câu nói về sync trong `AGENTS.md`, README, `CONTRIBUTING.md` và `git-flow.md`.

## Kết quả

- PR #89. Ba tiêu chí đạt: không file nào ngoài `docs` còn nhắc `shared/git` hay `sync.sh`; commitlint chặn AI attribution và `check-pr-command.mjs` chặn body sai (exit 2); `node --test "scripts/*.test.mjs"` 98/98.
- Tìm thêm: `pr-body.yml` chỉ có `workflow_call`, nên body PR của monorepo chưa được kiểm trên CI; giờ chạy trên `pull_request`.
- PR template đã về root ở Ticket này (Ticket 20 chỉ còn CODEOWNERS, issue template, copilot-instructions).
