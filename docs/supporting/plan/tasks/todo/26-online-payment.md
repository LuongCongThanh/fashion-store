---
status: todo
pr:
apps: [backend]
blocked-by:
  - 27-online-checkout-settlement
  - 28-reconciliation-expiry
---

# Thanh toán online và đối soát

Trước đây: be-demo#29 (trạng thái cũ `in-progress`).

Cross-repo blocked by: be-demo#28, be-demo#46

## Yêu cầu

**What to build:** Buyer có thể đặt đơn online qua VNPay hoặc MoMo, nhận xác nhận chỉ từ IPN/đối soát và có trạng thái tiền/đơn nhất quán khi hết hạn, trùng thông báo hoặc sai số tiền.

**Triển khai:** ba phần tuần tự, xem [issues/](./26-online-payment.md#kết-quả).

- [ ] Đơn online tạo Giữ hàng 15 phút; link thanh toán hết hạn sau 10 phút và chỉ cho thử lại đến phút thứ 7.
- [ ] Cổng thanh toán và thử lại được đại diện qua các lần Thanh toán riêng; VNPay/MoMo dùng cùng hợp đồng gateway.
- [ ] IPN và đối soát xác nhận thanh toán thành công, không xác nhận theo Return URL.
- [ ] IPN trùng hoặc thông báo đã xử lý không ghi trùng; sai số tiền tạo Cờ và không tự nhận sai lệch.
- [ ] Thanh toán thành công chuyển Giữ hàng thành trừ Tồn kho và Hàng chờ xuất trong cùng giao dịch.
- [ ] Tiền về sau khi đơn hết hạn, đã huỷ hoặc đã xử lý tạo Hoàn tiền/Yêu cầu Hoàn tiền và Cờ theo quy tắc hợp lệ.

## Kết quả

Effort này chia thành các Ticket [27-online-checkout-settlement](27-online-checkout-settlement.md), [28-reconciliation-expiry](28-reconciliation-expiry.md); nó xong khi các Ticket đó xong. Issue đã xong trước khi chuyển:

- Issue 01 Module payment và adapter VNPay/MoMo: `done`, be-demo#156 (merge 2026-11-29). [Issue đã xong](../../../../../apps/backend/docs/supporting/plan/tasks/done/29-online-payment/issues/01-payment-module-gateways.md).
- Bảng các phần cũ: `git show 860f79a8:apps/backend/docs/supporting/plan/tasks/todo/29-online-payment/issues/README.md`.
