# Fashion Store CMS

Admin Dashboard (Vue 3 + Vite + TypeScript) cho hệ thống Fashion Store.

## Chạy dự án

Cần Node 24 (`nvm use`).

```bash
pnpm install --frozen-lockfile   # ở root repo: một lockfile cho mọi app
cp .env.example .env.local   # sửa VITE_API_BASE_URL nếu cần
pnpm run dev                  # http://localhost:3001, cần Backend ở cổng 8080
```

| Lệnh                                                    | Việc                                                  |
| ------------------------------------------------------- | ----------------------------------------------------- |
| `pnpm run dev`                                           | Dev server (có overlay lỗi vue-tsc + ESLint)          |
| `pnpm run build` / `pnpm run preview`                     | Build production / xem bản build (PWA chỉ chạy ở đây) |
| `pnpm test` / `pnpm run test:coverage`                    | Unit + component test (Vitest)                        |
| `pnpm run test:e2e`                                      | E2E (Playwright)                                      |
| `pnpm run lint` / `pnpm run format` / `pnpm run typecheck` | Kiểm tra code                                         |
| `pnpm run gen:api`                                       | Sinh kiểu API từ tag OpenAPI của BE (`OPENAPI_URL`)   |
| `pnpm run knip` / `pnpm run analyze`                      | Tìm code thừa / xem kích thước bundle                 |

## Tài liệu

- Kiến trúc frontend: [docs/canonical/architecture/README.md](docs/canonical/architecture/README.md)
- Quy ước code (cây thư mục, đặt tên, lint, test, HTTP, lỗi, i18n, design system): [docs/canonical/conventions/README.md](docs/canonical/conventions/README.md)
- Thuật ngữ: [GLOSSARY.md](GLOSSARY.md)
- Giao diện: [`DESIGN.md`](DESIGN.md) là nguồn chuẩn về visual direction và quy tắc UI (thay cho phần design system trong CONVENTIONS §L) — xem thêm [UI/UX hardening plan](docs/supporting/plan/tasks/todo/01-ui-ux-hardening/guide.md)
