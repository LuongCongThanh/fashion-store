# Workspace Fashion Store: hướng dẫn cho agent

Đây là repo điều phối cho ba repo ứng dụng riêng. Đọc [GLOSSARY.md](GLOSSARY.md) để biết các tên dùng ở đây, và [docs/canonical/adr/](docs/canonical/adr/) để biết vì sao workspace có hình dạng này.

## Bố cục

| Ứng dụng | Thư mục (git repo riêng) | Stack | Package manager | Cổng local |
|---|---|---|---|---|
| Backend | `be-demo/` | NestJS, Prisma, PostgreSQL, Redis | npm | 8080 |
| CMS | `cms/` | Vue, Vite, Nuxt UI | npm | 3001 |
| Storefront | `fe-ecommerce-nike-style/` | Next.js | pnpm | 3000 |

- Repo này không bao giờ chứa code ứng dụng. Ba thư mục trên bị ignore ở đây. Một ngoại lệ: bộ E2E full-stack trong `e2e/` (ADR 0003), chỉ điều khiển các ứng dụng đang chạy qua HTTP và trình duyệt. Commit thay đổi của ứng dụng trong chính repo của ứng dụng đó.
- Từ kế hoạch tới một Ticket done (trạng thái theo từng repo, ai được làm gì, 12 bước): [shared/agents/ticket-flow.md](shared/agents/ticket-flow.md).
- Mỗi repo ứng dụng có `AGENTS.md` / `CLAUDE.md` riêng. Git flow, luật commit và PR template giống nhau ở mọi repo (ADR 0005). **Khi làm việc trong thư mục của một ứng dụng, luật của ứng dụng đó thắng file này.**
- Mọi PR của ứng dụng nhắm vào `dev` và merge bằng squash; phát hành đi `dev → main` bằng merge commit. Toàn bộ flow ở [shared/agents/git-flow.md](shared/agents/git-flow.md).
- Backend từ chối commit message có tên công cụ AI hoặc dòng AI attribution. Viết "every agent" thay cho tên công cụ.

## Chạy ở máy local

- `mise install`: các công cụ đã pin (Node, pnpm, mani, mprocs). Mỗi ứng dụng vẫn dùng `.nvmrc` riêng.
- `mprocs`: khởi động Redis và Mailpit (`docker compose`) cùng cả ba ứng dụng.
- PostgreSQL chạy trực tiếp trên máy, không chạy trong Docker. Không bật `be-demo/docker-compose.yml` cùng lúc với compose file của workspace: cả hai đều chiếm Redis ở cổng 6379.
- Mailpit hiện mọi email Backend gửi: http://localhost:8025.

## Làm việc trên nhiều repo

- `mise exec -- mani run status --all`, `mise exec -- mani run pull --all`, `mise exec -- mani run dev --all`, `mise exec -- mani run install --all`, `mise exec -- mani run audit --all` (xem `mani.yaml`).
- Trước một thay đổi chạm nhiều ứng dụng, kiểm mọi repo bị ảnh hưởng đều sạch (`mise exec -- mani run status --all`), và cho mỗi repo một branch và một PR riêng.
- Flow API Contract (Contract Version, Breaking Change, thứ tự merge cho một tính năng trải qua Backend và một consumer) ở [shared/agents/workspace.md](shared/agents/workspace.md). Làm đúng theo đó.

## Kiểm thử

- Chiến lược kiểm thử cho cả ba ứng dụng (mức rủi ro, trách nhiệm FE/BE, journey full-stack, gate, audit) ở [docs/canonical/testing/](docs/canonical/testing/README.md). Mỗi ứng dụng giữ strategy và traceability riêng trong repo của nó.

## File dùng chung

- `shared/skills.txt` liệt kê các skill mọi repo đều có. Mọi file trong `shared/agents/` (`workspace.md`, `docs-structure.md`, `git-flow.md`, `ticket-flow.md`) được chép sang `docs/agents/` ở từng repo.
- `shared/agents/docs-structure.md` là bố cục thư mục mà `docs/` của mọi repo theo: tài liệu chính thống trong `docs/canonical/`, tài liệu bổ trợ trong `docs/supporting/` (ADR 0004, ADR 0007).
- Muốn đổi các file này, sửa ở repo này và mở PR của nó. Sau khi merge, người dùng chạy `bash scripts/sync.sh --pr`, lệnh này mở hoặc cập nhật một Sync PR cho mỗi repo. Chỉ tự chạy khi người dùng yêu cầu (`git-flow.md`, mục workspace).
- `shared/git/` giữ tooling của Git flow chung (hook, config commitlint, `git-policy.mjs`, PR template, workflow kiểm tiêu đề và nội dung PR, config Dependabot); `scripts/sync.sh` chép nó sang từng repo (ADR 0005). Bản thân flow ở `shared/agents/git-flow.md`. Không sửa bản chép trong ứng dụng: workflow `Workspace` chạy hằng ngày gọi `scripts/sync.sh --check` và báo lỗi khi bản chép lệch.
