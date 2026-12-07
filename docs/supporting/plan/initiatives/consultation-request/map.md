# Yêu cầu tư vấn May đo sẵn để làm

Labels: wayfinder:map

## Destination

Yêu cầu tư vấn bản đầu đi trọn vòng, từ lúc Người mua gửi tới lúc cửa hàng gọi lại và đóng yêu cầu, và không còn quyết định nào bỏ ngỏ. Đích đạt khi:

- thuật ngữ đã vào `be-demo/GLOSSARY.md`;
- quy tắc nghiệp vụ, user story và tuân thủ của be-demo đã sửa;
- Work Item đã nằm trong một Phase;
- Ticket be-demo (và CMS nếu cần) đã viết ở `todo`.

Khi đó người dùng chuyển được [ticket 70 của Storefront](../../../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/todo/70-tailoring-consultation-form/spec.md) sang `ready-for-agent` ngay khi Contract Version có endpoint được phát hành. Map dừng trước bước code.

## Notes

- Lập ngày 2026-12-04, sau khi [kế hoạch trang chủ 3D atelier](../../../../../fe-ecommerce-nike-style/docs/supporting/plan/initiatives/atelier-home-3d/map.md) xong ticket 69. Ticket 70 chờ endpoint này; ticket 71 chờ model Bộ vest, nằm ngoài map.
- Nguồn nghiệp vụ: [nghiên cứu may bộ vest](../../../../../fe-ecommerce-nike-style/docs/supporting/research/atelier/tailoring-domain.md) (bảng "Quyết định đã chốt" và mục 7), [đề xuất Backend](../../../../../be-demo/docs/supporting/plan/roadmap.md) (D10 và mục 3), [`06-compliance.md`](../../../../../be-demo/docs/canonical/business/06-compliance.md).
- Domain do Backend sở hữu (`be-demo/GLOSSARY.md`, `be-demo/docs/canonical/business/`). Mỗi phiên đọc skill wayfinder; ticket grilling gọi thêm grilling và domain-modeling. Đọc `AGENTS.md` của repo bị ảnh hưởng.
- Ticket dùng format của [map Phase 0](../phase-0-decisions/map.md): `Type`, `Labels: wayfinder:<type>`, `Status: open|closed`, `Assignee:` (claim), `Blocked by:` theo số ticket trong `issues/`. Frontier = open, chưa claim, mọi blocker đã closed. Ticket research ghi kết quả trên nhánh `research/<tên>` (đẩy lên, không mở PR).
- Cho phép thực thi: ticket 06 ghi quyết định vào docs của be-demo và viết Ticket, qua PR của từng repo. Đây là một phần của đích, không phải code.
- Quyết định chốt khi lập map (phỏng vấn 2026-12-04, căn cứ nghiên cứu may bộ vest):
  - Phạm vi chỉ là Yêu cầu tư vấn bản đầu. Danh mục May đo (Phương thức bán, Vải, mẫu, "Giá từ", Bộ vest) để cho một map khác.
  - Yêu cầu tư vấn bản đầu gồm Tên, Số điện thoại, Ghi chú, Phong cách (tùy chọn) và bằng chứng đồng ý. Không gắn mẫu; Vải & màu, Phom, Kiểu ve thêm sau thành trường tùy chọn khi có danh mục, nên D10 của đề xuất Backend sửa theo. Không có Số đo; không tạo Đơn hàng hay Thanh toán.
  - Số điện thoại là dữ liệu cá nhân cơ bản. Đồng ý là một ô riêng, không tick sẵn, không gộp với đồng ý nhận tin. Chủ cửa hàng là người phụ trách dữ liệu. Ý kiến luật sư chỉ cần cho Số đo, nên không chặn map này.
  - Bằng chứng đồng ý dùng cơ chế CMP-02 sẵn có (phiên bản chính sách, thời điểm, kênh), thêm kênh "tư vấn may đo" vào CMP-01/CMP-02.
  - Thời hạn lưu: tên và số điện thoại được ẩn danh 12 tháng sau khi yêu cầu đóng. Yêu cầu tư vấn nằm trong Yêu cầu xoá dữ liệu (CMP-05); lượt Staff mở chi tiết được ghi lịch sử (CMP-07).
  - Vòng phía cửa hàng (biết có yêu cầu mới, xử lý, đóng) nằm trong phạm vi.

## Decisions so far

- [Cửa hàng nhận và xử lý Yêu cầu tư vấn](issues/01-store-handling.md): Staff xử lý trên CMS (danh sách hiện đủ số điện thoại, ghi lịch sử cả khi mở danh sách) kèm email báo không chứa dữ liệu cá nhân; vòng đời Mới → Đang xử lý → Đã đóng với kết quả bắt buộc; ghi chú nội bộ chỉ thêm; không giao, không mở lại, Staff không tạo hộ; màn hình CMS thành Ticket CMS.
- [be-demo đang chống lạm dụng endpoint công khai thế nào](issues/02-backend-throttling.md): chỉ có `@nestjs/throttler` trong bộ nhớ (20/phút theo IP toàn cục, vài route chặt hơn, một guard theo email); chưa có Redis hay CAPTCHA; docs lệch code; chưa đặt `trust proxy`.
- [Chống spam Yêu cầu tư vấn từ Khách vãng lai](issues/03-guest-abuse.md): 3 yêu cầu/10 phút theo IP (throttler trong bộ nhớ, chặn bởi Ticket `trust proxy`); trùng số khi yêu cầu cũ còn mở thì ghi lần gửi lại, phản hồi như thành công; honeypot, không CAPTCHA; chỉ nhận số Việt Nam, chuẩn hoá `0xxxxxxxxx`.

## Not yet specified

- **API Contract và Breaking Change**: thêm endpoint mới nhiều khả năng là bản minor không phá. Xác nhận khi viết Ticket ở ticket 06, theo `shared/agents/workspace.md`.

## Out of scope

- Danh mục May đo: Phương thức bán, Vải, Kiểu ve, mẫu, "Giá từ", Bộ vest, Bảng số đo, sửa BR-CAT (phần còn lại của [đề xuất Backend](../../../../../be-demo/docs/supporting/plan/roadmap.md)). Đây là một map khác.
- Lưu Số đo, lần thử, tiến độ đơn May đo, đặt cọc và thanh toán May đo trên web.
- Người mẫu 3D (Storefront ticket 71) và giao diện form (Storefront ticket 70, đã có spec).
