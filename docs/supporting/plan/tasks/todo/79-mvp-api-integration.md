---
status: todo
pr:
apps: [cms]
blocked-by:
  - 80-catalog-acceptance
  - 81-identity-session
  - 82-cod-orders
  - 83-inventory
  - 84-voucher-acceptance
---

# Nối API thật cho MVP theo từng module

Trước đây: cms#07 (trạng thái cũ `needs-triage`).

## Yêu cầu

**Nguồn:** kế hoạch release MVP ở workspace `docs/business-implementation/` (Phase 1–2, Work breakdown). Mỗi issue dưới đây là một Work Item của workspace.

### Vấn đề

Các module CMS đã hoàn tất chuyển cấu trúc ở [06-cms-architecture-design](../../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/spec.md) và chuyển endpoint sang `lib/api/` ở [09-backend-code-in-modules](../../../../../apps/cms/docs/supporting/plan/tasks/done/09-backend-code-in-modules/spec.md). Năm Work Item dưới đây hiện tập trung vào tích hợp API thật và các operation Backend còn thiếu; chúng không còn chờ migration CMS.

### Cách làm

- Migration CMS 06/09 đã hoàn tất; mỗi issue nối caller trong `lib/api/` của module sở hữu ([ADR 0005](../../../../../apps/cms/docs/canonical/adr/0005-backend-code-in-owning-module.md)) mà không chờ các slice đó.
- Dùng type hiện tại từ `@fashion-store/api-contract`; khi operation chưa có, phối hợp thay đổi Backend và consumer trong cùng workspace PR. Nối caller có kiểu và kiểm thử lỗi/quyền thật; không đoán API.
- Backend là nguồn sự thật cho trạng thái và hành động; CMS hiển thị `allowedActions[]`, không tự dựng state machine.
- Ghi phụ thuộc Ticket hiện có trong `blocked-by` của Ticket tương ứng. Không chờ Contract Version riêng: thay đổi Backend OpenAPI và consumer cùng lúc.

### Issues

| #   | Issue                                                                | Work Item      | Phase |
| --- | -------------------------------------------------------------------- | -------------- | ----- |
| 01  | [Nghiệm thu catalog trên API thật](80-catalog-acceptance.md)         | P1-CAT-CMS-ACC | 1     |
| 02  | [Đăng nhập, session và quyền trên API thật](81-identity-session.md)  | P2-IDN-CMS     | 2     |
| 03  | [Xử lý đơn COD](82-cod-orders.md)                                    | P2-ORD-CMS     | 2     |
| 04  | [Tồn kho trên API thật](83-inventory.md)                             | P2-INV-CMS     | 2     |
| 05  | [Nghiệm thu quản lý Voucher trên API thật](84-voucher-acceptance.md) | P2-VCH-CMS     | 2     |

Phase sau thêm issue mới vào thư mục này khi workspace tách Work Item thành Ticket.

## Kết quả

Effort này chia thành các Ticket [80-catalog-acceptance](80-catalog-acceptance.md), [81-identity-session](81-identity-session.md), [82-cod-orders](82-cod-orders.md), [83-inventory](83-inventory.md), [84-voucher-acceptance](84-voucher-acceptance.md); nó xong khi các Ticket đó xong.
