# Fashion Store workspace

Monorepo của 3 ứng dụng Fashion Store (ADR 0009), cùng phiên bản công cụ, cách chạy local, hướng dẫn cho agent và bộ E2E full-stack trong `e2e/`.

| Ứng dụng | Thư mục | Repo cũ (chỉ đọc) | Cổng local |
|---|---|---|---|
| Backend | `apps/backend/` | [be-demo](https://github.com/LuongCongThanh/be-demo) | 8080 |
| CMS | `apps/cms/` | [fashion-store-cms](https://github.com/LuongCongThanh/fashion-store-cms) | 3001 |
| Storefront | `apps/storefront/` | [fe-ecommerce-nike-style](https://github.com/LuongCongThanh/fe-ecommerce-nike-style) | 3000 |

Lịch sử của từng ứng dụng được giữ trong `apps/`; số PR cũ trong commit message trỏ về repo cũ. Lý do tổ chức như vậy nằm trong [docs/canonical/adr/](docs/canonical/adr/).

## Cài đặt lần đầu

Cần có: [mise](https://mise.jdx.dev/getting-started.html), Docker, PostgreSQL cài trên máy.

1. Clone và cài đặt:

   ```bash
   git clone https://github.com/LuongCongThanh/fashion-store.git
   cd fashion-store
   scripts/bootstrap.sh   # cài công cụ, tạo file env, cài dependency của 3 app
   ```

2. Tạo user và database khớp với `DATABASE_URL` mặc định trong `apps/backend/.env` (mật khẩu `nestjs_demo`):

   ```bash
   sudo -u postgres createuser --createdb --pwprompt nestjs_demo
   sudo -u postgres createdb --owner nestjs_demo nestjs_demo
   ```

3. Chạy migration của Backend theo README của `apps/backend`.
4. Chạy `node scripts/doctor.mjs`. Script chỉ đọc, kiểm công cụ, Node từng repo, đăng nhập `gh`, PostgreSQL, Redis và Mailpit. Mỗi dòng `FAIL` kèm lệnh sửa.

## Hằng ngày

| Việc | Lệnh |
|---|---|
| Chạy Redis, Mailpit và 3 app | `mprocs` |
| Chuyển về `dev` và kéo code mới | `git switch dev && git pull --ff-only` |
| Cài dependency của 3 app và `e2e/` (build luôn `packages/api-contract`) | `pnpm install` |
| Lint, typecheck, test, build những gì thay đổi chạm tới so với `origin/dev` | `pnpm exec nx affected -t lint typecheck test build` |
| Chạy một target cho mọi project, lần sau lấy từ cache | `pnpm exec nx run-many -t build` |
| Sinh lại type API Contract sau khi đổi `openapi.json` | `pnpm exec nx run api-contract:build` |
| Kiểm tra lỗ hổng dependency | `pnpm audit` |
| Đẩy file trong `shared/` xuống 3 repo (mở Sync PR) | `bash scripts/sync.sh --pr` |
| Chạy E2E full-stack (dừng `mprocs` trước) | `cd e2e && pnpm exec playwright test` ([hướng dẫn](e2e/README.md)) |
| Kiểm link trong tài liệu workspace | `node scripts/check-docs.mjs` |
| Mở workspace trong VS Code (settings và extension gợi ý cho cả 3 app) | `code fashion-store.code-workspace` |

- Mailpit hiện mọi email Backend gửi: http://localhost:8025.
- PostgreSQL chạy trên máy, không chạy trong Docker. Không chạy `apps/backend/docker-compose.yml` cùng lúc với workspace: cả hai cùng dùng cổng Redis 6379.

## Agent

Claude Code, Codex và Copilot đọc [AGENTS.md](AGENTS.md). Tên gọi dùng chung nằm trong [GLOSSARY.md](GLOSSARY.md).

Mở agent tại thư mục `fashion-store/`, không mở ở thư mục cha. Chỉ khi đó agent mới đọc được `AGENTS.md` của workspace và `.claude/settings.local.json` (file này không commit). Mỗi repo ứng dụng có `.claude/settings.local.json` riêng, dùng khi mở thẳng repo đó.
