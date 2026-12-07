# Git Workflow

Repo này theo **một Git flow chung** cho Backend, CMS và Storefront: [docs/agents/git-flow.md](docs/agents/git-flow.md) (workspace ADR 0005, lấy flow của Backend làm chuẩn). Branch, tên branch, commit, AI attribution, Pull Request, merge, release, hotfix, hook và bảo vệ branch đều ở đó.

Hook, `commitlint.config.mjs`, `scripts/git-policy.mjs`, `scripts/check-pr-body.sh`, `.github/pull_request_template.md` và `.github/workflows/pr.yml` chỉ có một bản, ở root của monorepo (workspace#19).

Phần dưới chỉ ghi những gì riêng của Backend.

## Hook

Hook nằm ở `.husky/` của root monorepo và chạy cho từng app có file thay đổi. `pre-commit` chạy `node scripts/skills.mjs check` khi commit có đổi skill hoặc hook của agent (workspace#111), rồi `lint-staged`. `pre-push` chạy `pnpm run typecheck`, bỏ qua khi thay đổi chỉ gồm file nhóm `docs` hoặc `ci`; test chạy trên CI. Node theo `.nvmrc` (`nvm use`).

## CI (`.github/workflows/`)

- `ci.yml` — chạy trên mọi PR và push vào `dev`/`main`: kiểm tra agent config, commit-message policy, lint, typecheck, unit test + coverage, e2e trên Postgres và Redis, schema/migration drift, báo cáo operation chưa có e2e (`pnpm run e2e:contract-report`, ở step summary), OpenAPI contract, `contract-guard` (PR nâng dependency không được đổi contract, xem `docs/agents/dependency-contract-change.md`), Markdown link, build và Docker build.
- `ci.yml`, `pr.yml` — ở `.github/workflows/` của root, xem [quality gates](../../docs/canonical/testing/quality-gates.md#job-ci) và [git flow](docs/agents/git-flow.md) mục 6.
- Dependabot (`.github/dependabot.yml`) — mở PR cập nhật `npm`, GitHub Actions, `Dockerfile`, Docker Compose vào `dev` hằng tuần. Job `PR body` của `pr.yml` bỏ qua PR do `dependabot[bot]` tạo. `commitlint` bỏ qua commit Dependabot (header `chore|ci(deps…): bump` kèm trailer `Signed-off-by: dependabot[bot]`, xem `isDependabotCommit` trong `scripts/git-policy.mjs`), kể cả sau khi squash-merge; khi sửa message squash, giữ nguyên header và trailer đó.

Template: `.github/pull_request_template.md`. Task theo dõi ở `docs/supporting/plan/`.

## Check bắt buộc trên `main` và `dev`

Branch protection không được kiểm chứng từ file trong repository. Trong GitHub settings, xác nhận `main`/`dev` yêu cầu Pull Request, block force push và require các check `CI OK`, `PR title and commits` và `PR body` (workspace#111).

Hook local có thể bị bỏ qua bằng `--no-verify`; branch protection là lớp chặn phía remote nếu đã bật.

---

## Branch `master` (legacy)

`master` là branch legacy, được giữ lại để tránh phá vỡ CI/CD pipeline cũ, external integration, link/automation cũ, và historical reference. **Không dùng `master` cho development mới.**

Branch trunk là `main`; xác nhận default branch và branch protection trực tiếp trong GitHub settings.
