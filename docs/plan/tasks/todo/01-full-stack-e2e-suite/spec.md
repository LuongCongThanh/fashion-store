---
status: ready-for-agent
pr:
blocked-by: []
---

# Dựng bộ E2E full-stack và chạy J0

Cross-repo blocked by: —

Work Item `P0-E2E-WS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Thiết kế: [critical journeys](../../../../testing/critical-journeys.md#thiết-kế-runner), [ADR 0003](../../../../adr/0003-full-stack-e2e-in-workspace.md).

## Vấn đề

Kế hoạch release lấy hành trình J0–J9 làm cổng Phase, nhưng thư mục `e2e/` chưa tồn tại. Không có bộ chạy thì không Phase nào có bằng chứng full-stack, và audit tính mọi hành trình là chưa xong.

## Cách làm

Tạo `e2e/` ở gốc workspace: một project Playwright riêng, script khởi động và fixture tạo dữ liệu qua API Admin của Backend, đúng thiết kế runner trong `docs/testing/critical-journeys.md`. Bộ này chỉ nói chuyện với ứng dụng qua HTTP và trình duyệt, không import source ứng dụng. Ticket này chỉ cần J0; stub provider (VNPay, MoMo, GHN) thêm cùng J6 và J8 ở Phase 3.

## Tiêu chí hoàn tất

- [ ] `e2e/` có `package.json`, `playwright.config.ts`, script khởi động Redis, Mailpit, Backend (`DATABASE_URL` trỏ `fashion_store_e2e`), Storefront và CMS ở build production, tắt MSW.
- [ ] Mỗi lần chạy reset database bằng `prisma migrate reset --force` và seed một lần; mỗi test tự tạo dữ liệu với mã duy nhất.
- [ ] J0 chạy xanh: chỉ Sản phẩm `active` hiện; giá bằng Giá áp dụng từ Backend; Sản phẩm hết hàng theo quyết định "PDP availability UX" (BR-CAT-07, BR-CAT-08, BR-PRC-03).
- [ ] Khi fail lưu trace, video, screenshot và log Backend làm artifact.
- [ ] Workflow nightly của workspace checkout ba repo và chạy bộ này ([quality gates](../../../../testing/quality-gates.md)).
- [ ] `critical-journeys.md` ghi đúng trạng thái J0 và J7 theo kết quả chạy thật.
- [ ] `mprocs`/`mani` hoặc README workspace có lệnh chạy bộ E2E ở máy local.
