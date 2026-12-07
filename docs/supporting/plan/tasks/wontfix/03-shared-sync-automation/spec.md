---
status: wontfix
pr:
blocked-by: []
---

# Tự mở PR sync khi `shared/` đổi, và một nguồn cho check bắt buộc

Cross-repo blocked by: —

**Không làm (2026-12-08, workspace#24):** `shared/` và sync bị bỏ khi workspace thành monorepo ([ADR 0009](../../../../../canonical/adr/0009-monorepo-pnpm-nx.md)): Git tooling có một bản ở root từ workspace#19, skill từ workspace#21, còn `shared/` bị xoá ở workspace#18. Không còn gì để sync.

Work Item `P0-FND-WS-SYNC` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [retro 01/12/2026](../../../../reports/2026-12-01-retro-plan-review-and-phase-0.md) mục 2.

## Vấn đề

- Check `cross-repo` (lệch file dùng chung) đỏ trên `main` từ PR #11 tới khi chạy `scripts/sync.sh` bằng tay ngày 01/12/2026; không ai được báo.
- Khi `pr-title.yml`/`pr-body.yml` chuyển sang reusable workflow, tên check đổi thành `pr-title / conventional-title`, nhưng branch protection của 3 repo vẫn đòi tên cũ: PR sync của CMS bị chặn merge cho tới khi sửa protection bằng tay ở cả 3 repo.

## Cách làm

1. Workflow mới (hoặc job trong `workspace.yml`) chạy khi push vào `main` có đổi `shared/**`: checkout 3 repo, chạy `SKIP_SKILLS=1 scripts/sync.sh`, push nhánh `chore/shared-sync` và mở PR vào `dev` của từng repo có thay đổi, dùng body theo template (kiểm bằng `scripts/git-policy.mjs pr`). Cần token có quyền ghi 3 repo (secret, chỉ tham chiếu theo tên).
2. `shared/git/required-checks.json`: danh sách check bắt buộc chung (`pr-title / conventional-title`, `pr-body / template-sections`) và của từng repo. Script `scripts/protect.mjs` đọc file và áp vào branch protection `dev`/`main` qua `gh api`; chạy tay, có `--dry-run` in diff.
3. Workflow hẹn giờ fail thì mở (hoặc cập nhật) một GitHub issue `workspace-check-failed` trong repo workspace, để người dùng nhận thông báo.
4. `shared/agents/git-flow.md` mục 10 trỏ tới `required-checks.json` thay vì liệt kê lại tên check.

## Tiêu chí hoàn tất

- [ ] Sửa một file trong `shared/` trên nhánh thử: workflow mở PR sync ở đúng các repo bị ảnh hưởng.
- [ ] `node scripts/protect.mjs --dry-run` in đúng cấu hình hiện tại của 3 repo, không đổi gì.
- [ ] Workflow hẹn giờ fail tạo issue; lần chạy xanh sau đó đóng issue.
