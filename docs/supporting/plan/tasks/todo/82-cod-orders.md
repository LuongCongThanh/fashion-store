---
status: todo
pr:
apps: [cms]
blocked-by:
  - 81-identity-session
  - 37-staff-cod-order-operations
---

# Xử lý đơn COD

Trước đây: cms#07 issue 03 (trạng thái cũ `needs-triage`), một phần của [79-mvp-api-integration](79-mvp-api-integration.md).

## Yêu cầu

Work Item `P2-ORD-CMS`. Hành trình J5 ở workspace `docs/canonical/testing/critical-journeys.md`.

### Công việc

Phối hợp với Backend Ticket [37](37-staff-cod-order-operations.md): dùng type từ `@fashion-store/api-contract` và cập nhật consumer cùng Backend trong workspace. Nối màn hình Orders: danh sách, chi tiết, lịch sử và thao tác COD. Phạm vi dừng ở Đang đóng gói; Bàn giao GHN thuộc Phase 3.

### Tiêu chí hoàn tất

- [ ] Danh sách đơn có lọc và phân trang theo contract; chi tiết hiện Dòng đơn theo bản chụp, địa chỉ, tổng tiền, lịch sử trạng thái.
- [ ] Nút thao tác chỉ hiện theo `allowedActions[]` của Backend; không suy luận từ trạng thái ở client.
- [ ] Staff xác nhận đơn và chuyển Đang đóng gói (J5).
- [ ] Staff huỷ đơn bắt buộc nhập lý do; sau huỷ Hàng chờ xuất trả về Tồn kho và lượt Voucher được trả (J5, BR-INV-07, BR-VCH-08).
- [ ] Chi tiết đơn COD hiện số đơn Hoàn hàng trước đây của cùng số điện thoại (BR-ORD-11) nếu contract có.
- [ ] Lỗi xung đột trạng thái (hai Staff thao tác cùng lúc) hiện thông báo và tải lại đơn.
- [ ] Report ghi Backend revision, lệnh và kết quả.

### Comments
