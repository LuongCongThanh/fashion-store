# be-demo đang chống lạm dụng endpoint công khai thế nào

Part of: [Yêu cầu tư vấn May đo sẵn để làm](../map.md)
Type: research
Labels: wayfinder:research
Status: open
Assignee:
Blocked by: —

## Question

Trong `be-demo`: endpoint công khai nào (đăng ký, đăng nhập, quên mật khẩu, tra đơn Khách vãng lai…) đang có giới hạn tần suất, CAPTCHA hay kiểm tra khác? Dùng thư viện hay cơ chế gì (Redis, `@nestjs/throttler`…), khóa theo IP, theo email/số điện thoại hay cả hai, ngưỡng bao nhiêu, cấu hình ở đâu, có ADR hay quy tắc nào (`05-auth-security.md`)? Đầu ra là đầu vào cho ticket 03; không đề xuất phương án.
