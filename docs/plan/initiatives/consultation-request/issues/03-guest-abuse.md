# Chống spam Yêu cầu tư vấn từ Khách vãng lai

Part of: [Yêu cầu tư vấn May đo sẵn để làm](../map.md)
Type: grilling
Labels: wayfinder:grilling
Status: closed
Assignee: LuongCongThanh
Blocked by: 02

## Question

Khách vãng lai gửi Yêu cầu tư vấn không cần đăng nhập. Giới hạn tần suất theo IP, theo số điện thoại hay cả hai, ngưỡng bao nhiêu? Có cần CAPTCHA hay honeypot không? Trùng số điện thoại trong khi một yêu cầu cũ còn mở thì gộp, từ chối hay tạo mới? Có kiểm tra định dạng số điện thoại Việt Nam không? Dùng lại cơ chế ticket 02 tìm được nếu có.

## Answer

2026-12-05, grilling với chủ dự án. Căn cứ: [be-demo đang chống lạm dụng endpoint công khai thế nào](02-backend-throttling.md).

1. **Giới hạn tần suất theo IP:** 3 Yêu cầu tư vấn / 10 phút cho mỗi IP, riêng cho route gửi Yêu cầu tư vấn. Không có bộ đếm riêng theo số điện thoại: đổi số là vượt qua được, còn gửi lặp từ một số đã được luật 4 xử lý.
2. **Bộ đếm:** dùng lại `@nestjs/throttler` trong bộ nhớ như các route khác. Chuyển sang Redis là việc chung của mọi endpoint, không thuộc map này.
3. **`trust proxy`:** một Ticket Backend riêng, viết ở ticket 06. Ticket endpoint Yêu cầu tư vấn bị chặn bởi Ticket này, vì sau proxy thiếu nó thì giới hạn theo IP đếm IP của proxy.
4. **Trùng số điện thoại khi yêu cầu cũ còn mở** (Mới hoặc Đang xử lý): không tạo yêu cầu mới, không trả lỗi. Phản hồi giống hệt khi thành công, để không lộ một số điện thoại đã có yêu cầu. Yêu cầu đang mở ghi thêm một lần gửi lại (thời điểm, Ghi chú mới nếu có), Staff thấy trên CMS. Bằng chứng đồng ý của lần gửi lại vẫn được lưu. Yêu cầu cũ đã đóng thì gửi lại tạo yêu cầu mới.
5. **Honeypot, không CAPTCHA:** form có một ô ẩn; ô ẩn có giá trị thì Backend trả về như thành công và không lưu gì. Không dùng CAPTCHA bên thứ ba (gửi dữ liệu ra ngoài, phải khai trong chính sách). Mở lại CAPTCHA khi Staff thấy spam thật lọt qua.
6. **Số điện thoại Việt Nam:** chỉ nhận số 10 chữ số; người dùng nhập `0…`, `84…` hoặc `+84…`, có dấu cách hoặc dấu chấm. Backend chuẩn hoá về `0xxxxxxxxx` trước khi lưu và so trùng; số không hợp lệ trả 400. Checkout và đăng ký giữ regex lỏng hiện tại; thống nhất hai chỗ đó nằm ngoài map này.
