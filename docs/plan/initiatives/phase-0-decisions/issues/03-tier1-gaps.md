# Xử lý chỗ thiếu của Tier 1 trong API Contract

Part of: [Phase 0 không còn việc phải quyết](../map.md)
Type: grilling
Labels: wayfinder:grilling
Status: closed
Assignee: chủ dự án
Blocked by: 02

## Question

Với mỗi nhu cầu Tier 1 của CMS mà ticket 02 thấy `openapi-v0.8.0` chưa có hoặc có một phần: thêm vào Ticket Backend nào (và Phase nào), hay hạ phạm vi CMS? Khi xong, cms#05/07 ghi kết quả dưới `## Comments` và đóng; mục "Tier 1 contract needs answered" của Phase 0 được tick.

## Resolution

2026-12-02, grilling với người dùng. Không hạ phạm vi CMS, trừ Settings (ở lại Phase 4). Ghi vào Ticket Backend ở be-demo PR #212.

- **Nhập kho:** là một lý do của Điều chỉnh tồn kho (GLOSSARY của be-demo), không có operation riêng. CMS gọi `adjust` với `delta > 0` và lý do `RECEIPT`. be-demo#65.
- **Lý do điều chỉnh:** danh sách cố định `RECEIPT`, `DAMAGED`, `SAMPLE`, `COUNT_CORRECTION`, `OTHER` (bắt buộc ghi chú). Breaking Change của `AdjustInventoryDto`, chưa consumer nào dùng. be-demo#65; đóng câu hỏi mở ở `inventory.md` §9.
- **BR-INV-11:** giữ 409, không thêm field vào `ErrorResponseDto`; CMS đọc `maximumDecrease` từ `GET /admin/inventory/{variantId}`, được khai schema. be-demo#65.
- **Tên trường:** `onShelfQuantity` thành `stockQuantity` (Tồn kho = `Stock`); chưa có trong contract nên không phải Breaking Change. be-demo#65.
- **Sổ biến động:** thêm cột `type`, `order_id`; trả `actorName` qua service public của `identity` (theo ticket 05). be-demo#65, #51.
- **Đơn hàng:** cột danh sách và field chi tiết (snapshot giá, phân bổ Voucher, Buyer và địa chỉ, lịch sử trạng thái, `allowedActions[]`) theo cms#05/07; xác nhận hàng loạt là một request trả kết quả từng đơn. be-demo#53.
- **Quyền:** `OPERATIONS_ORDER_VIEW/MANAGE` (be-demo#53), `OPERATIONS_INVENTORY_VIEW/MANAGE` thay `CATALOG_PRODUCT_*` (be-demo#65), `ADMINISTRATION_SETTINGS_VIEW/MANAGE` (be-demo#36). Role mặc định của Staff có Quyền đơn hàng và tồn kho theo `02-actors-permissions.md`, nên hết lệch "Staff 403 khi điều chỉnh tồn kho".
- **Settings:** ở lại Phase 4 trong be-demo#36 (giữ quyết định ở `phase-2.md`, màn CMS P4-SET-CMS cùng Phase); #36 thêm endpoint đọc/cập nhật và lịch sử thay đổi. Không còn thuộc Tier 1 của CMS.
