# Full-stack E2E

Các journey trong [critical journeys](../docs/canonical/testing/critical-journeys.md), chạy trên Backend, Storefront và CMS thật ([ADR 0003](../docs/canonical/adr/0003-full-stack-e2e-in-workspace.md)). Bộ test chỉ nói chuyện với các ứng dụng qua HTTP và trình duyệt, không bao giờ import source của chúng.

## Chạy ở máy local

Mỗi máy làm một lần: tạo database riêng cho bộ test (bị reset mỗi lần chạy, không bao giờ là database dev):

```bash
sudo -u postgres createdb --owner nestjs_demo fashion_store_e2e
pnpm install --frozen-lockfile   # ở root repo
cd e2e && pnpm exec playwright install chromium
```

Sau đó dừng `mprocs` (bộ test cần cổng 8080, 3000 và 3001) rồi chạy:

```bash
cd e2e && pnpm exec playwright test
```

Playwright khởi động từng ứng dụng qua `scripts/start.ts`: Redis và Mailpit bằng `docker compose`, rồi Backend (reset `fashion_store_e2e`, seed một lần, build, `node dist/main`), Storefront (`next build` với MSW tắt, `next start`) và CMS (`vite build`, `vite preview`). Mỗi test tự tạo dữ liệu qua Admin API với một tag riêng, nên các test chạy song song được.

| Biến               | Dùng để                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------- |
| `E2E_DATABASE_URL` | Dùng database khác; mặc định `postgresql://nestjs_demo:nestjs_demo@localhost:5432/fashion_store_e2e` |
| `E2E_SKIP_BUILD=1` | Dùng lại bản build gần nhất của từng ứng dụng                                                        |
| `E2E_SKIP_INFRA=1` | Không chạy `docker compose up`                                                                       |
| `E2E_DB_FRESH=1`   | Database vừa tạo, còn trống: chạy `migrate deploy` thay cho `migrate reset`                          |

Khi test lỗi: `test-results/` giữ trace, video và ảnh chụp màn hình; mỗi test lỗi còn đính kèm log trong `.run/<app>.log`. `pnpm exec playwright show-report` mở report HTML.

## Bố cục

- `journeys/`: mỗi journey một spec, đặt tên theo ID (`j0-browse-catalog.spec.ts`).
- `support/admin-api.ts`: tạo Danh mục, size, màu, Sản phẩm, Biến thể và Giá khuyến mãi qua Admin API.
- `support/env.ts`: cổng, URL, Admin đã seed và biến môi trường của Backend.
- `support/test.ts`: hàm `test` của bộ test, đính kèm log ứng dụng vào test bị lỗi.

CI: job `Full-stack journeys` của `.github/workflows/ci.yml` chạy hằng đêm, khi chạy tay, và trên PR đổi chính CI hoặc có label `ci:full`; PR thường không chạy nó (workspace#111).
