# Git Workflow

Repo này theo **một Git flow chung** cho Backend, CMS và Storefront: [docs/agents/git-flow.md](docs/agents/git-flow.md) (workspace ADR 0005, lấy flow của Backend làm chuẩn). Branch, tên branch, commit, AI attribution, Pull Request, merge, release, hotfix, hook và bảo vệ branch đều ở đó.

Hook, `commitlint.config.mjs`, `scripts/git-policy.mjs`, `scripts/check-pr-body.sh`, `.github/pull_request_template.md` và `.github/workflows/pr.yml` chỉ có một bản, ở root của monorepo (workspace#19).

Phần dưới chỉ ghi những gì riêng của Backend.

## Hook

Hook nằm ở `.husky/` của root monorepo và chạy cho từng app có file thay đổi. `pre-commit` chạy `node scripts/skills.mjs check` khi commit có đổi skill hoặc hook của agent (workspace#111), rồi `lint-staged`. `pre-push` chạy `node scripts/pre-push-typecheck.mjs` từ root, bỏ qua khi thay đổi chỉ gồm file nhóm `docs` hoặc `ci`; test chạy trên CI. Node 24 được ghim ở `.nvmrc` của workspace root.

## CI (`.github/workflows/`)

- `ci.yml`, `pr.yml` — ở `.github/workflows/` của root. Với Backend, `ci.yml` chạy khi code của nó bị ảnh hưởng: lint, typecheck, unit test + coverage, build (`Affected`); OpenAPI contract, schema/migration drift, seed, e2e trên Postgres và Redis, báo cáo operation chưa có e2e (`Backend (contract, migrations, e2e)`); Docker build; `API Contract` trên mọi PR (PR nâng dependency không được đổi contract, xem `docs/agents/dependency-contract-change.md`). Danh sách đầy đủ ở [quality gates](../../docs/canonical/testing/quality-gates.md#job-ci) và [git flow](docs/agents/git-flow.md) mục 6.
- Dependabot (`.github/dependabot.yml`) — mở PR cập nhật `npm`, GitHub Actions, `Dockerfile`, Docker Compose vào `dev` hằng tuần. Job `PR body` của `pr.yml` bỏ qua PR do `dependabot[bot]` tạo. `commitlint` bỏ qua commit Dependabot (header `chore|ci(deps…): bump` kèm trailer `Signed-off-by: dependabot[bot]`, xem `isDependabotCommit` trong `scripts/git-policy.mjs`), kể cả sau khi squash-merge; khi sửa message squash, giữ nguyên header và trailer đó.

Template: `.github/pull_request_template.md`. Task theo dõi ở `docs/supporting/plan/`.

## Check bắt buộc trên `main` và `dev`

Branch protection không được kiểm chứng từ file trong repository. Trong GitHub settings, xác nhận `main`/`dev` yêu cầu Pull Request, block force push và require các check `CI OK`, `PR title and commits` và `PR body` (workspace#111).

Hook local có thể bị bỏ qua bằng `--no-verify`; branch protection là lớp chặn phía remote nếu đã bật.

---

## Branch `master` (legacy)

`master` là branch legacy, được giữ lại để tránh phá vỡ CI/CD pipeline cũ, external integration, link/automation cũ, và historical reference. **Không dùng `master` cho development mới.**

Branch trunk là `main`; xác nhận default branch và branch protection trực tiếp trong GitHub settings.
