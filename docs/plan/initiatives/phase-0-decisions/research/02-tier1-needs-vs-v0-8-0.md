# Nhu cầu Tier 1 của CMS đối chiếu `openapi-v0.8.0`

Ticket: [issues/02](../issues/02-tier1-needs-vs-v0-8-0.md). Nguồn nhu cầu: `cms/docs/plan/tasks/todo/05-three-repo-restructure/issues/07-tier1-contract-needs.md`.

Cách làm: lấy `docs/openapi/openapi.json` tại tag `openapi-v0.8.0` của be-demo, đối chiếu từng dòng. Ticket Backend lấy từ `be-demo/docs/plan/tasks/todo/*/spec.md`. Chỉ đọc, không sửa repo ứng dụng.

## Những gì `v0.8.0` có liên quan Tier 1

- Tồn kho (tag `Inventory`, 4 operation): `GET /api/v1/admin/inventory/{variantId}`, `POST /api/v1/admin/inventory/{variantId}/adjust` (body `AdjustInventoryDto`: `delta`, `reason`), `POST /api/v1/admin/inventory/{variantId}/counts` (body `CreateStockCountDto`: `physicalCount`), `POST /api/v1/admin/inventory/counts/{countId}/confirm`. `GET` và `adjust` chỉ khai response `200`/`201` rỗng (không có schema) và `429`.
- Đơn hàng: chỉ phía Buyer, `POST /api/v1/checkout/quote` và `POST /api/v1/checkout/orders/COD` (response `PlacedOrderResponseDto`: `id`, `orderNumber`, `status`, `paymentMethod`, `subtotal`, `discount`, `shippingFee`, `total`, `placedAt`). Không có path `/admin/orders`, không có `/me/orders`.
- Enum `OrderStatus` có đủ 9 mã: `PENDING_PAYMENT`, `PLACED`, `CONFIRMED`, `PACKING`, `SHIPPING`, `DELIVERED`, `COMPLETED`, `CANCELLED`, `RETURNED_TO_SENDER`.
- Cài đặt: không có path nào chứa `setting`. `CheckoutQuoteResponseDto` chỉ có cờ chỉ đọc `shippingFeeFallback` và `codAllowed`.
- Enum `Permission` (14 giá trị): `CATALOG_PRODUCT_VIEW/MANAGE`, `CATALOG_CATEGORY_VIEW/MANAGE`, `CATALOG_PRODUCT_OPTION_VIEW/MANAGE`, `PRICING_SALE_PRICE_VIEW/MANAGE`, `PRICING_VOUCHER_VIEW/MANAGE`, `ADMINISTRATION_ROLE_VIEW/MANAGE`, `ADMINISTRATION_INTERNAL_ACCOUNT_VIEW/MANAGE`. Không có `OPERATIONS_*`, không có giá trị cho settings.

## Bảng đối chiếu

Trạng thái: có / một phần / thiếu.

### inventory (US-701, US-702)

| Nhu cầu CMS | Trạng thái | Bằng chứng trong `v0.8.0` | Ticket Backend đang mở |
|---|---|---|---|
| Danh sách theo Variant (SKU, tên Product, size, màu) | thiếu | Không có `GET /api/v1/admin/inventory` (chỉ `GET .../inventory/{variantId}`, một Variant mỗi lần). | 65-inventory-list-movement-history (bước 3: `GET /api/v1/admin/inventory`, mỗi dòng `variantId`, `sku`, `productId`, `productName`, size, màu) |
| Cột Tồn kho, Giữ hàng, Hàng chờ xuất, Số lượng bán được | một phần | `GET .../inventory/{variantId}` có operation nhưng response không có schema trong contract (200 rỗng), nên 4 field không nằm trong contract. Tên field trong code (theo ticket 61/65): `onShelfQuantity`, `reservedQuantity`, `availableQuantity`, `maximumDecrease`; `onShelfQuantity` hiện là Tồn kho, lệch GLOSSARY. | 65 (bước 2 nêu đổi tên `onShelfQuantity`, có thể là Breaking Change; chưa quyết) |
| Lọc: tìm theo SKU / tên Product | thiếu | Không có query `q` trên inventory (`q` chỉ có ở `GET /api/v1/admin/products`). | 65 (query `q`) |
| Lọc: Số lượng bán được dưới ngưỡng Staff nhập | thiếu | Không có query tương ứng. | 65 (query `availableBelow`; mặc định 5 là của form CMS) |
| Nhập kho: số lượng theo Variant | một phần | Không có operation riêng cho nhập kho. `POST .../adjust` nhận `delta` có dấu nên `delta` dương làm tăng tồn, nhưng là điều chỉnh, không phải nhập kho; `counts` + `confirm` là kiểm kê. | Không ticket nào mở thêm "nhập kho" cho Tier 1 (34-returns-refunds chỉ nhập kho hàng hoàn). |
| Điều chỉnh tăng/giảm với lý do bắt buộc từ danh sách cố định | một phần | `POST .../adjust`, `AdjustInventoryDto` required `delta`, `reason`. `reason` là `string` tự do (example "Damaged stock count"), không phải danh sách cố định. Ticket 61: `reason` tối thiểu 3 ký tự, `delta` = 0 trả 409. | Không ticket nào đổi sang danh sách cố định; `be-demo/docs/architecture/modules/inventory.md` (dòng 93) còn là câu hỏi mở. |
| Giảm vượt Số lượng bán được trả lỗi kèm mức tối đa (BR-INV-11) | một phần | Contract của `adjust` chỉ khai `201` và `429`; `ErrorResponseDto` chỉ có `statusCode`, `message`, `requestId`, không có field mức tối đa. Mức tối đa chỉ có ở `maximumDecrease` của `GET .../inventory/{variantId}` (theo ticket 61/65, không nằm trong schema). | Không có. 61 chỉ viết e2e, không đổi `src/`. |
| Sổ biến động: thời gian, Variant, loại, số lượng có dấu, lý do, tham chiếu Order, người thực hiện | thiếu | Không có operation đọc `inventory_movements`. | 65 (bước 4: `GET /api/v1/admin/inventory/movements`; cột `type` và `order_id` chưa có trong schema, thêm là đổi schema và phải hỏi); 51-order-stock-movements (ghi movement khi checkout trừ kho) |
| Sổ biến động: lọc theo Variant, loại, khoảng ngày; phân trang | thiếu | Như trên. | 65 (`variantId`, `from`, `to`, `type` nếu có cột; phân trang kế thừa `PaginationDto`) |

### orders (US-601, US-602, US-604)

| Nhu cầu CMS | Trạng thái | Bằng chứng trong `v0.8.0` | Ticket Backend đang mở |
|---|---|---|---|
| Danh sách Order cho CMS, lọc theo trạng thái (9 mã) | thiếu | Không có `GET /api/v1/admin/orders`. Enum `OrderStatus` đủ 9 mã nên phần mã trạng thái có, phần lọc thì không. | 53-staff-cod-order-operations (danh sách Staff lọc theo trạng thái) |
| Lọc: phương thức thanh toán, khoảng ngày; tìm theo Mã đơn hoặc số điện thoại | thiếu | Không có operation/query. Chỉ có schema `PaymentMethod` dùng trong `PlacedOrderResponseDto`. | 53 |
| Dòng danh sách: Mã đơn, thời điểm đặt, Buyer tên + điện thoại, tổng, trạng thái, phương thức thanh toán | thiếu | Không có response danh sách. `PlacedOrderResponseDto` có `orderNumber`, `placedAt`, `total`, `status`, `paymentMethod` nhưng không có tên/điện thoại Buyer và không phải response admin. | 53 (không liệt kê cột; chỉ ghi lọc/tìm) |
| Chi tiết: Order line với snapshot giá và phân bổ Voucher (ADR 0012) | thiếu | Không có operation chi tiết Order. `CheckoutQuoteLineDto` có `listPrice`, `unitPrice`, `lineTotal` cho báo giá, không có phân bổ Voucher theo dòng. | 53 (chi tiết đơn; không nêu field phân bổ Voucher) |
| Chi tiết: subtotal / giảm giá / phí ship / tổng | một phần | Có ở `PlacedOrderResponseDto` (`subtotal`, `discount`, `shippingFee`, `total`) nhưng chỉ trả khi đặt hàng, không có endpoint đọc lại. | 53 |
| Chi tiết: Buyer + địa chỉ giao hàng, phương thức thanh toán | thiếu | `CreateCheckoutQuoteDto` nhận `contactName`, `contactPhone`, `shippingAddress`, `shippingProvinceCode`, `shippingWardCode` (đầu vào), không có response đọc lại. | 53 |
| Chi tiết: lịch sử trạng thái (từ → đến, thời gian, người thực hiện, lý do) | thiếu | Không có schema/field lịch sử trạng thái. | 53 chỉ ghi "mỗi thao tác ghi audit gồm người thực hiện và giá trị trước/sau", không nói field trả cho CMS. Chưa thấy ticket nêu rõ. |
| `allowedActions[]` trên response admin theo trạng thái và Quyền (C8) | thiếu | Không có field `allowedActions` trong contract. | 53 (chi tiết đơn có `allowedActions[]` do Backend tính) |
| Hành động xác nhận (T6) | thiếu | Không có operation. | 53 |
| Hành động bắt đầu đóng gói (T8) | thiếu | Không có operation. | 53 |
| Hành động huỷ có lý do bắt buộc (T7/T9) | thiếu | Không có operation. | 53 (huỷ đơn COD, lý do bắt buộc); 31 và 33 cho huỷ đơn đã thanh toán online |
| Xác nhận hàng loạt (US-602 AC2) | thiếu | Không có operation. | 53 ("từng đơn hoặc hàng loạt"; chưa chọn một request hay nhiều) |
| Không có Cờ cần xử lý ở Tier 1 (C15) | không áp dụng | Contract không có Cờ, đúng như CMS mong. | 33 sẽ thêm lọc theo Cờ (ngoài Tier 1) |

### settings (US-1002)

| Nhu cầu CMS | Trạng thái | Bằng chứng trong `v0.8.0` | Ticket Backend đang mở |
|---|---|---|---|
| Phí ship dự phòng (Admin) | thiếu | Không có operation settings. Quote chỉ trả cờ chỉ đọc `shippingFeeFallback`. | 36-compliance-operations-reporting (cấu hình FallbackShippingFee, chỉ Admin; không nêu endpoint) |
| Ngưỡng miễn phí ship (Admin) | thiếu | Không có operation. | 36 (FreeShippingThreshold) |
| Hạn mức COD (Admin) | thiếu | Không có operation. Quote có `codAllowed` (chỉ đọc). | 36 (CodLimit) |
| Mỗi thay đổi ghi lịch sử | thiếu | Không có. | 36 không nêu lịch sử thay đổi cài đặt |
| Phí ship phẳng của Tier 1 nằm ở settings | thiếu | Không có (xem trên). | 36; bị chặn bởi 17, 28, 33, 34 nên đứng sau 33 |
| Thông tin cửa hàng là nội dung tĩnh của Frontend, không API | có (đúng kỳ vọng) | Không có path nào cho thông tin cửa hàng. | không cần |

### Permissions

| Nhu cầu CMS | Trạng thái | Bằng chứng trong `v0.8.0` | Ticket Backend đang mở |
|---|---|---|---|
| `OPERATIONS_*` cho xem Order | thiếu | Enum `Permission` không có `OPERATIONS_*`. | 53 chỉ nói "quyền truy cập theo RBAC", không đặt tên giá trị |
| `OPERATIONS_*` cho thao tác Order (manage) | thiếu | Như trên. | 53 (như trên) |
| `OPERATIONS_*` cho xem tồn kho | thiếu | Tồn kho hiện dùng `CATALOG_PRODUCT_VIEW` (ticket 61/65). | 65 bước 5: dùng `CATALOG_PRODUCT_VIEW`; tách `OPERATIONS_INVENTORY_*` là "quyết định riêng", chưa làm |
| `OPERATIONS_*` cho quản lý tồn kho (nhập, điều chỉnh) | thiếu | Ghi tồn kho hiện cần `CATALOG_PRODUCT_MANAGE` (ticket 61). | 65 (như trên); 61 ghi lệch: Staff chỉ có quyền xem nên 403 khi điều chỉnh, trong khi `docs/business/02-actors-permissions.md` giao cho cả Staff |
| `ADMINISTRATION_*` cho settings | thiếu | Chỉ có `ADMINISTRATION_ROLE_*` và `ADMINISTRATION_INTERNAL_ACCOUNT_*`. | 36 ("chỉ bởi Admin"; không nêu tên giá trị) |
| Staff và Admin đều có quyền Order và Inventory; settings chỉ Admin | một phần | `AccountType` có `CUSTOMER`/`STAFF`/`ADMIN`; gán quyền theo Role (`/api/v1/admin/roles`, `/api/v1/admin/permissions`). Chưa có giá trị quyền Order/settings nên chưa kiểm được ánh xạ; với tồn kho, Staff hiện chỉ xem (ticket 61). | 61, 65, 53, 36 (xem trên) |

## Số liệu

32 dòng có phán quyết (không tính dòng "Cờ" là không áp dụng và dòng "Thông tin cửa hàng" là có, đúng kỳ vọng):

- có: 0 (cộng 1 dòng "Thông tin cửa hàng" đúng kỳ vọng nên tính riêng)
- một phần: 6 (inventory 4, orders 1, permissions 1)
- thiếu: 26 (inventory 5, orders 11, settings 5, permissions 5)

## Chỗ thiếu cần quyết

- Không ticket Backend nào nêu thao tác "nhập kho" (số lượng theo Variant). Hiện chỉ có `adjust` với `delta` và kiểm kê.
- Lý do điều chỉnh: contract là `string` tự do; `inventory.md` dòng 93 còn mở câu hỏi "danh sách cố định hay tự do"; CMS cần danh sách cố định.
- Lỗi BR-INV-11 mang mức tối đa: `ErrorResponseDto` không có field này; mức tối đa chỉ có ở `maximumDecrease` của GET theo từng Variant, không nằm trong schema.
- Tên field `onShelfQuantity` đang là Tồn kho (lệch GLOSSARY); ticket 65 bước 2 chờ người dùng chọn, có thể là Breaking Change.
- Schema `inventory_movements` thiếu `type` và `order_id`; ticket 65 và 51 dừng lại hỏi nếu phải đổi schema.
- Tên người thực hiện trong sổ biến động: ticket 65 trả `actorUserId`, tên người thực hiện tuỳ quyết định ở bước 1 (chỗ ghép dữ liệu).
- Cột danh sách Order và field chi tiết Order (snapshot giá, phân bổ Voucher, địa chỉ, lịch sử trạng thái) chưa được ticket 53 liệt kê; 53 chỉ nêu lọc/tìm, `allowedActions[]` và hành động.
- Xác nhận hàng loạt: ticket 53 cho phép "từng đơn hoặc hàng loạt", chưa chọn một request hay nhiều.
- Tên giá trị Quyền: không ticket nào đặt tên `OPERATIONS_*` cho Order; 65 hoãn `OPERATIONS_INVENTORY_*` thành "quyết định riêng"; 36 không đặt tên Quyền settings.
- Lệch quyền Staff: Staff hiện chỉ có `CATALOG_PRODUCT_VIEW` nên không điều chỉnh được tồn kho, trái với `02-actors-permissions.md` và cms#05/07.
- Settings: ticket 36 không nêu endpoint và lịch sử thay đổi; 36 bị chặn bởi 33 và 34 nên nằm sau các ticket Order.
- Thứ tự phụ thuộc: 65 bị chặn bởi 51 và 58; 53 bị chặn bởi 17, 27, 28, 41, 51 (17, 27, 28, 41 đã xong, 51 còn mở).
