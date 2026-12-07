---
status: done
pr: #34
blocked-by: []
---

# Dựng bộ E2E full-stack và chạy J0

Cross-repo blocked by: —

Work Item `P0-E2E-WS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Thiết kế: [critical journeys](../../../../../canonical/testing/critical-journeys.md#thiết-kế-runner), [ADR 0003](../../../../../canonical/adr/0003-full-stack-e2e-in-workspace.md).

## Vấn đề

Kế hoạch release lấy hành trình J0–J9 làm cổng Phase, nhưng thư mục `e2e/` chưa tồn tại. Không có bộ chạy thì không Phase nào có bằng chứng full-stack, và audit tính mọi hành trình là chưa xong.

## Cách làm

Tạo `e2e/` ở gốc workspace: một project Playwright riêng, script khởi động và fixture tạo dữ liệu qua API Admin của Backend, đúng thiết kế runner trong `docs/testing/critical-journeys.md`. Bộ này chỉ nói chuyện với ứng dụng qua HTTP và trình duyệt, không import source ứng dụng. Ticket này chỉ cần J0; stub provider (VNPay, MoMo, GHN) thêm cùng J6 và J8 ở Phase 3.

## Tiêu chí hoàn tất

- [x] `e2e/` có `package.json`, `playwright.config.ts`, script khởi động Redis, Mailpit, Backend (`DATABASE_URL` trỏ `fashion_store_e2e`), Storefront và CMS ở build production, tắt MSW.
- [x] Mỗi lần chạy reset database bằng `prisma migrate reset --force` và seed một lần; mỗi test tự tạo dữ liệu với mã duy nhất.
- [ ] J0 chạy xanh: chỉ Sản phẩm `active` hiện; giá bằng Giá áp dụng từ Backend; Sản phẩm hết hàng theo quyết định "PDP availability UX" (BR-CAT-07, BR-CAT-08, BR-PRC-03).
- [x] Khi fail lưu trace, video, screenshot và log Backend làm artifact.
- [x] Workflow nightly của workspace checkout ba repo và chạy bộ này ([quality gates](../../../../../canonical/testing/quality-gates.md)).
- [x] `critical-journeys.md` ghi đúng trạng thái J0 và J7 theo kết quả chạy thật.
- [x] `mprocs`/`mani` hoặc README workspace có lệnh chạy bộ E2E ở máy local.

## Kết quả

- Bộ chạy, reset/seed, artifact, workflow nightly và lệnh local đã xong (PR #34).
- J0 xanh cho hai phần đầu (chỉ `active`, giá áp dụng). Phần nhãn hết hàng là `test.fixme`, chờ quyết định "PDP availability UX"; J0 xanh hoàn toàn được theo dõi ở Work Item `P1-E2E-J0` của Phase 1.
- J0 bắt được lỗi PDP hiện giá gốc thay cho giá Sale; sửa ở fe-ecommerce-nike-style#184.
