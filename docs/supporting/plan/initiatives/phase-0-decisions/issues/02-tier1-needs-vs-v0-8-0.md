# Nhu cầu Tier 1 của CMS đối chiếu `openapi-v0.8.0`

Part of: [Phase 0 không còn việc phải quyết](../map.md)
Type: research
Labels: wayfinder:research
Status: closed
Assignee: chủ dự án
Blocked by: —

## Question

[cms#05/07](../../../../../../cms/docs/supporting/plan/tasks/done/05-three-repo-restructure/issues/07-tier1-contract-needs.md) liệt kê dữ liệu và hành động CMS cần cho inventory, orders, settings và permissions, viết trước khi có `openapi-v0.8.0`. Với từng dòng: `v0.8.0` đã có chưa (operation, field, filter, permission nào), có một phần, hay thiếu? Có Ticket Backend nào đang mở sẽ thêm nó không? Đầu ra: bảng dòng → trạng thái → bằng chứng (path trong `openapi.json`, Ticket).

## Resolution

2026-12-01, research. Chi tiết: [02-tier1-needs-vs-v0-8-0.md](https://github.com/LuongCongThanh/fashion-store/blob/research/tier1-needs-vs-v0-8-0/docs/plan/initiatives/phase-0-decisions/research/02-tier1-needs-vs-v0-8-0.md) trên nhánh `research/tier1-needs-vs-v0-8-0` (không merge).

- 32 dòng: 0 có, 6 một phần, 26 thiếu. `openapi-v0.8.0` chưa có `/admin/orders`, danh sách tồn kho, sổ biến động, settings, hay giá trị `OPERATIONS_*` nào.
- Phần lớn chỗ thiếu có Ticket Backend đang mở: 53 (đơn hàng, `allowedActions`), 65 (danh sách và sổ biến động tồn kho), 36 (settings, chưa nêu endpoint và lịch sử).
- Không Ticket nào phủ: Nhập kho riêng, lý do điều chỉnh theo danh sách cố định, lỗi BR-INV-11 kèm số tối đa, giá trị permission cụ thể, field chi tiết đơn (snapshot giá, phân bổ Voucher, lịch sử trạng thái), chọn bulk confirm.
- Staff hiện chỉ có `CATALOG_PRODUCT_VIEW`: 403 khi điều chỉnh tồn kho, trái `02-actors-permissions.md`.
