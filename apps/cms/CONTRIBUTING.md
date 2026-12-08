# Git, commit và pull request

> Quy ước cấu trúc source hiện hành: [kiến trúc](docs/canonical/architecture/README.md) và [conventions](docs/canonical/conventions/README.md); ADR ghi quyết định kiến trúc và lịch sử thay thế.

Repo này theo **một Git flow chung** cho Backend, CMS và Storefront: [docs/agents/git-flow.md](docs/agents/git-flow.md) (workspace ADR 0005). Branch, commit, AI attribution, PR template, merge, release, hook và bảo vệ branch đều ở đó. Hook, `commitlint.config.mjs`, `scripts/git-policy.mjs`, `scripts/check-pr-body.sh`, PR template, `pr.yml` chỉ có một bản, ở root của monorepo (workspace#19).

## Khác biệt của CMS

- Lệnh của hook:
  - `pre-commit` (ở root monorepo) chạy `pnpm exec lint-staged` (ESLint `--fix` và Prettier cho file `*.{ts,vue}` đã stage; xem [`lint-staged.config.ts`](lint-staged.config.ts)).
  - `pre-push` chặn push thẳng vào `main`, `dev`, `master`, kiểm tên branch, rồi chạy `node scripts/pre-push-typecheck.mjs` từ root, gồm cả project phụ thuộc. Bỏ qua typecheck khi thay đổi so với `origin/dev` chỉ gồm file nhóm `docs` hoặc `ci`. Hook không chạy test; test chạy trên CI.
- Check bắt buộc trên `main` và `dev`: `CI OK` (gom mọi job của [`ci.yml`](../../.github/workflows/ci.yml)), `PR title and commits` và `PR body` (của [`pr.yml`](../../.github/workflows/pr.yml)); xem [quality gates](../../docs/canonical/testing/quality-gates.md#job-ci).

## GitHub

`.github/pull_request_template.md`:

> Nguồn: [`.github/pull_request_template.md`](../../.github/pull_request_template.md) — tài liệu không chép lại code, đọc file.

Mẫu issue: [`.github/ISSUE_TEMPLATE/bug_report.yml`](../../.github/ISSUE_TEMPLATE/bug_report.yml) và [`.github/ISSUE_TEMPLATE/feature_request.yml`](../../.github/ISSUE_TEMPLATE/feature_request.yml). Đọc file, tài liệu không chép lại các trường.

Tra cứu: [Mục lục chủ đề](docs/canonical/conventions/README.md) · [Toàn bộ tài liệu](docs/README.md).
