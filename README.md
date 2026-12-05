# Fashion Store workspace

Repo điều phối cho 3 ứng dụng của Fashion Store. Repo này **không chứa code** của các ứng dụng. Nó chỉ giữ những thứ dùng chung: phiên bản công cụ, cách chạy local, hướng dẫn cho agent, và danh sách skill dùng chung.

| Ứng dụng | Repo | Cổng local |
|---|---|---|
| Backend | [be-demo](https://github.com/LuongCongThanh/be-demo) | 8080 |
| CMS | [fashion-store-cms](https://github.com/LuongCongThanh/fashion-store-cms) | 3001 |
| Storefront | [fe-ecommerce-nike-style](https://github.com/LuongCongThanh/fe-ecommerce-nike-style) | 3000 |

Lý do chọn cách tổ chức này: [ADR 0001](docs/adr/0001-polyrepo-with-coordination-repo.md) và [ADR 0002](docs/adr/0002-automatic-contract-versioning.md).

## Cài đặt lần đầu

Cần có sẵn: [mise](https://mise.jdx.dev/getting-started.html), Docker và PostgreSQL cài trên máy.

```bash
git clone https://github.com/LuongCongThanh/fashion-store.git
cd fashion-store
scripts/bootstrap.sh   # cài công cụ, clone 3 repo, cài dependency, tạo file env
```

Sau khi cài, chạy `node scripts/doctor.mjs`: nó kiểm công cụ và phiên bản, Node của từng repo, đăng nhập `gh`, trạng thái 3 repo, PostgreSQL, Redis và Mailpit (trên Windows thêm `core.symlinks` và Developer Mode). Mỗi dòng `FAIL` có kèm lệnh sửa. Script chỉ đọc, không sửa gì trên máy.

Các lệnh `mani` bên dưới được gọi qua `mise exec` để dùng đúng phiên bản đã pin, kể cả khi shell chưa được cấu hình tự động kích hoạt mise.

### PostgreSQL

Chạy một lần để tạo user và database khớp với `DATABASE_URL` mặc định trong `be-demo/.env`:

```bash
sudo -u postgres createuser --createdb --pwprompt nestjs_demo   # mật khẩu: nestjs_demo
sudo -u postgres createdb --owner nestjs_demo nestjs_demo
```

Sau đó chạy migration của Backend theo README của `be-demo`.

## Hằng ngày

| Việc | Lệnh |
|---|---|
| Chạy tất cả (Redis, Mailpit, 3 app) | `mprocs` |
| Xem trạng thái git cả 3 repo | `mise exec -- mani run status --all` |
| Kéo code mới | `mise exec -- mani run pull --all` |
| Chuyển cả 3 repo về `dev` | `mise exec -- mani run dev --all` |
| Cài dependency cả 3 repo (npm hoặc pnpm tùy repo) | `mise exec -- mani run install --all` |
| Kiểm tra lỗ hổng dependency | `mise exec -- mani run audit --all` |
| Đẩy skill và hướng dẫn chung xuống 3 repo | `scripts/sync.sh` |
| Kiểm máy dev khi có gì đó không chạy | `node scripts/doctor.mjs` |
| Chạy bộ E2E full-stack (dừng `mprocs` trước) | `cd e2e && npx playwright test` ([hướng dẫn](e2e/README.md)) |
| Kiểm link và anchor trong tài liệu workspace | `node scripts/check-docs.mjs` |
| Mở cả 3 repo trong VS Code | `code fashion-store.code-workspace` |

Mailpit (xem email Backend gửi): http://localhost:8025

## Agent

Claude Code, Codex và Copilot đều đọc [AGENTS.md](AGENTS.md). Tên gọi dùng chung nằm trong [GLOSSARY.md](GLOSSARY.md).

Mở agent tại thư mục `fashion-store/` này, không phải thư mục cha: chỉ khi đó agent đọc được `AGENTS.md` của workspace và cấu hình riêng `.claude/settings.local.json` (phạm vi tin cậy của auto mode; file này không commit). Mỗi repo app có bản `.claude/settings.local.json` riêng cho khi mở thẳng trong repo đó.
