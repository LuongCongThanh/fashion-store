---
status: todo
pr:
apps: [storefront]
blocked-by: []
kind: logic
approved:
  files: []
  commands: []
retro-turns:
allow-test-changes: false
---

# Spec 70: Form "Yêu cầu tư vấn may đo" trên trang chủ

Trước đây: storefront#70.

## Yêu cầu

Branch: `feature/104-tailoring-consultation-form`

Part of: [Kế hoạch trang chủ 3D atelier](../../../../../apps/storefront/docs/supporting/plan/initiatives/atelier-home-3d/map.md).

Phụ thuộc: map [Yêu cầu tư vấn May đo sẵn để làm](../../initiatives/consultation-request/map.md) phải hoàn tất issue 06 để tạo Ticket Backend/CMS cần thiết và chốt endpoint. Chỉ chuyển Ticket này sang `ready-for-agent` sau khi endpoint có trong `apps/backend/docs/openapi/openapi.json` và type được sinh qua package `@fashion-store/api-contract`. Không tự suy đoán endpoint.

### Problem Statement

Ticket 67 để phần 6 của trang chủ là thông tin liên hệ tĩnh. Brief atelier muốn người mua gửi yêu cầu tư vấn kèm mẫu và lựa chọn của mình; cửa hàng gọi lại để hẹn đo. Backend chưa có endpoint.

### Solution

- Form ở phần 6 (và nơi "Khám phá may đo"/thẻ Phong cách dẫn tới): Tên, Số điện thoại, Ghi chú, kèm Phong cách đã chọn nếu người mua đến từ thẻ Phong cách.
- Ô đồng ý riêng, không đánh dấu sẵn, nói rõ cửa hàng dùng số điện thoại để liên hệ tư vấn; không gộp với đồng ý nhận tin.
- React Hook Form + schema route-owned trong `home/_lib/schemas/`; request function trong `home/_lib/api/` qua Endpoint list (ADR 0005); không báo thành công trước khi server trả về.
- Không có bước chọn ngày giờ; không thu Số đo.

### Acceptance criteria

- [ ] Gửi thành công hiện xác nhận sau phản hồi server; lỗi validate và lỗi server hiện đúng chỗ, giữ dữ liệu đã nhập.
- [ ] Không gửi được khi chưa tích ô đồng ý; nội dung đồng ý song ngữ.
- [ ] Test component + MSW cho thành công, lỗi validate, lỗi server.
- [ ] Dùng type từ `@fashion-store/api-contract` cho endpoint đã triển khai; không sửa tay file sinh tự động.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check` xanh.
