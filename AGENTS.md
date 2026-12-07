# Workspace Fashion Store: hướng dẫn cho agent

Đây là monorepo của ba ứng dụng (ADR 0009). Chuyển đổi đang làm dở: workspace#17–18 thêm Nx, rồi bỏ tooling của polyrepo; tới lúc đó, phần dưới còn nói tới `shared/` và sync là của polyrepo cũ. Đọc [GLOSSARY.md](GLOSSARY.md) để biết các tên dùng ở đây, và [docs/canonical/adr/](docs/canonical/adr/) để biết vì sao workspace có hình dạng này.

## Bố cục

| Ứng dụng | Thư mục | Stack | Package manager | Cổng local |
|---|---|---|---|---|
| Backend | `apps/backend/` | NestJS, Prisma, PostgreSQL, Redis | pnpm | 8080 |
| CMS | `apps/cms/` | Vue, Vite, Nuxt UI | pnpm | 3001 |
| Storefront | `apps/storefront/` | Next.js | pnpm | 3000 |

- Code của ba ứng dụng nằm trong `apps/`, kèm lịch sử từ repo cũ (đã đóng băng, sẽ archive ở workspace#18). Bộ E2E full-stack ở `e2e/` (ADR 0003). Một pnpm workspace với một lockfile ở root cho cả ba ứng dụng và `e2e/` (workspace#16): chạy `pnpm install` ở root.
- Từ kế hoạch tới một Ticket done (trạng thái theo từng repo, ai được làm gì, 12 bước): [shared/agents/ticket-flow.md](shared/agents/ticket-flow.md).
- Mỗi repo ứng dụng có `AGENTS.md` / `CLAUDE.md` riêng. Git flow, luật commit và PR template giống nhau ở mọi repo (ADR 0005). **Khi làm việc trong thư mục của một ứng dụng, luật của ứng dụng đó thắng file này.**
- Mọi PR của ứng dụng nhắm vào `dev` và merge bằng squash; phát hành đi `dev → main` bằng merge commit. Toàn bộ flow ở [shared/agents/git-flow.md](shared/agents/git-flow.md).
- Backend từ chối commit message có tên công cụ AI hoặc dòng AI attribution. Viết "every agent" thay cho tên công cụ.

## Chạy ở máy local

- `mise install`: các công cụ đã pin (Node, pnpm, mprocs). Mỗi ứng dụng vẫn dùng `.nvmrc` riêng.
- `mprocs`: khởi động Redis và Mailpit (`docker compose`) cùng cả ba ứng dụng.
- PostgreSQL chạy trực tiếp trên máy, không chạy trong Docker. Không bật `apps/backend/docker-compose.yml` cùng lúc với compose file của workspace: cả hai đều chiếm Redis ở cổng 6379.
- Mailpit hiện mọi email Backend gửi: http://localhost:8025.

## Làm việc trên nhiều repo

- Flow API Contract (Contract Version, Breaking Change, thứ tự merge cho một tính năng trải qua Backend và một consumer) ở [shared/agents/workspace.md](shared/agents/workspace.md). Làm đúng theo đó.

## Kiểm thử

- Chiến lược kiểm thử cho cả ba ứng dụng (mức rủi ro, trách nhiệm FE/BE, journey full-stack, gate, audit) ở [docs/canonical/testing/](docs/canonical/testing/README.md). Mỗi ứng dụng giữ strategy và traceability riêng trong repo của nó.

## File dùng chung

- Mọi file trong `shared/agents/` (`workspace.md`, `docs-structure.md`, `git-flow.md`, `ticket-flow.md`) còn có bản chép ở `docs/agents/` của từng app cho tới workspace#23. Sửa thì sửa cả bản ở `shared/agents/` lẫn ba bản chép.
- Skill mọi app dùng chỉ có một bản ở root, mỗi agent một thư mục: `.agents/skills/` (nguồn, Codex), `.claude/skills/`, `.github/skills/` (Copilot chỉ đọc `.github` ở root), ghim trong `skills-lock.json`. Sửa ở `.agents/skills/`, chạy `node scripts/skills.mjs sync`; `node scripts/skills.mjs check` chạy trong CI. Skill chỉ một app dùng ở lại app đó (workspace#21).
- `shared/agents/docs-structure.md` là bố cục thư mục mà `docs/` của mọi repo theo: tài liệu chính thống trong `docs/canonical/`, tài liệu bổ trợ trong `docs/supporting/` (ADR 0004, ADR 0007).
- Tooling của Git flow chỉ có một bản, ở root: hook `.husky/`, `commitlint.config.mjs`, `scripts/git-policy.mjs`, `scripts/check-pr-body.sh`, `scripts/check-pr-command.mjs`, `.github/pull_request_template.md`, `.github/workflows/pr.yml` (kiểm tiêu đề, commit và body PR), `.github/dependabot.yml` (workspace#19). CI của cả ba app là `.github/workflows/ci.yml`, chỉ chạy job mà file thay đổi cần ([quality gates](docs/canonical/testing/quality-gates.md#job-ci), workspace#111). Bản thân flow ở `shared/agents/git-flow.md`.
