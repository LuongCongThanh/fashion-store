# Cửa hàng nhận và xử lý Yêu cầu tư vấn

Part of: [Yêu cầu tư vấn May đo sẵn để làm](../map.md)
Type: grilling
Labels: wayfinder:grilling
Status: closed
Assignee: chủ dự án
Blocked by: —

## Question

Cửa hàng biết có Yêu cầu tư vấn mới bằng cách nào: email báo tới hộp thư cửa hàng, danh sách trên CMS, hay cả hai? Email có được chứa tên và số điện thoại không, khi EmailLog giữ địa chỉ nhận 90 ngày? Ai xử lý (Staff, Admin)? Vòng đời là gì (ví dụ mới → đã liên hệ → đóng, có trạng thái "không liên lạc được" hay "đã hẹn đo" không), ai được đổi trạng thái, có cần ghi chú nội bộ không? Đầu ra quyết định màn hình CMS có thành Ticket không.

## Answer

2026-12-04, grilling với chủ dự án.

1. **Biết có yêu cầu mới:** CMS là nơi xử lý, có danh sách và số đếm yêu cầu "Mới". Kèm một email báo cho mỗi yêu cầu mới, gửi ngay qua outbox/worker, **không chứa tên hay số điện thoại** (chỉ "Có 1 Yêu cầu tư vấn mới" và link CMS). Địa chỉ nhận lấy từ biến môi trường của be-demo (ví dụ `CONSULTATION_NOTIFY_EMAIL`), không lấy từ Settings của CMS (Phase 4); biến trống thì không gửi.
2. **Ai xử lý:** Staff, và Admin (có mọi quyền của Staff). Không có vai trò riêng.
3. **Vòng đời:** Mới → Đang xử lý (đã liên hệ ít nhất một lần) → Đã đóng. Đóng thì bắt buộc chọn kết quả: Đã hẹn đo, Không có nhu cầu, Không liên lạc được, Spam. Đồng hồ ẩn danh 12 tháng tính từ lúc đóng.
4. **Ghi chú nội bộ:** chỉ thêm, không sửa hay xóa; lưu người viết và thời điểm; Người mua không thấy. Thêm được cả khi yêu cầu đã đóng; không đổi trạng thái, không reset đồng hồ 12 tháng. Ẩn danh yêu cầu thì ẩn danh luôn ghi chú.
5. **Không giao** yêu cầu cho một Staff cụ thể ở bản đầu.
6. **Không mở lại** yêu cầu đã đóng; khách liên hệ lại thì Staff ghi chú trên yêu cầu cũ hoặc khách gửi yêu cầu mới.
7. **Danh sách CMS hiện số điện thoại đầy đủ**, để Staff gọi ngay. Danh sách còn hiện thời điểm gửi, tên, Phong cách, trạng thái, kết quả; lọc theo trạng thái, mới nhất lên đầu.
8. **Ghi lịch sử xem (CMP-07):** riêng danh sách Yêu cầu tư vấn ghi lịch sử mỗi lần mở hoặc chuyển trang (Staff, thời điểm, các yêu cầu hiện trên trang), vì danh sách chứa số điện thoại; mở chi tiết cũng được ghi. Danh sách đơn hàng giữ luật cũ (mở danh sách không ghi). CMP-07 thêm một dòng cho trường hợp này.
9. **Staff không tạo** Yêu cầu tư vấn trên CMS ở bản đầu: yêu cầu chỉ đến từ form web, vì yêu cầu tạo hộ không có bằng chứng đồng ý của khách.
10. **Màn hình CMS** (danh sách, chi tiết, đổi trạng thái kèm kết quả, ghi chú) thành một Ticket CMS, viết ở ticket 06.
