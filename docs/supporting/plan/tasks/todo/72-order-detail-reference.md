---
status: ready-for-agent
pr:
apps: [cms]
blocked-by: []
---

# Phase 4.3: Order detail làm reference cho archetype Detail

Trước đây: cms#01 issue 09, một phần của [69-ui-ux-hardening](69-ui-ux-hardening.md).

## Yêu cầu

Áp archetype Detail lên `OrderDetailView`:

- Header gồm link quay lại, mã, badge và **một** nút hành động tiếp theo. Huỷ để trong menu, có xác nhận.
- Thanh tiến trình trạng thái (`aria-current=step`).
- `lg:grid-cols-[1fr_22rem]`: sản phẩm + tổng tiền / sidebar dính chứa khách, giao hàng, thanh toán, lịch sử.
- `OrderItems` dùng `tabular-nums`, căn phải, SKU mono.

Sau khi duyệt thì rollout sang Product detail và Customer detail.

Nguồn: hallmark #6.

Test: OrderDetailView spec cho đúng nút tiếp theo theo `nextOrderStatuses`, huỷ có xác nhận, bước hiện tại.
