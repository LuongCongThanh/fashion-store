# be-demo đang chống lạm dụng endpoint công khai thế nào

Part of: [Yêu cầu tư vấn May đo sẵn để làm](../map.md)
Type: research
Labels: wayfinder:research
Status: closed
Assignee: chủ dự án
Blocked by: —

## Question

Trong `be-demo`: endpoint công khai nào (đăng ký, đăng nhập, quên mật khẩu, tra đơn Khách vãng lai…) đang có giới hạn tần suất, CAPTCHA hay kiểm tra khác? Dùng thư viện hay cơ chế gì (Redis, `@nestjs/throttler`…), khóa theo IP, theo email/số điện thoại hay cả hai, ngưỡng bao nhiêu, cấu hình ở đâu, có ADR hay quy tắc nào (`05-auth-security.md`)? Đầu ra là đầu vào cho ticket 03; không đề xuất phương án.

## Answer

2026-12-04, research. Chi tiết: [02-backend-throttling.md](https://github.com/LuongCongThanh/fashion-store/blob/research/consultation-backend-throttling/docs/plan/initiatives/consultation-request/research/02-backend-throttling.md) trên nhánh `research/consultation-backend-throttling` (không merge).

- Cơ chế đang chạy: `@nestjs/throttler` làm guard toàn cục, 20 request/60 s theo IP, đếm trong bộ nhớ từng process; chưa có Redis, CAPTCHA, honeypot hay khóa tài khoản.
- Giới hạn riêng theo route: `login`, `google` 5/phút theo IP; `forgot-password`, `resend-verification` dùng `EmailThrottlerGuard` tự viết (1/60 s theo route + email, trong bộ nhớ).
- Docs (`05-auth-security.md`, ADR 0008) mô tả Redis với khóa IP + email; code chưa khớp, và docs tự ghi nhận điều này.
- Endpoint ghi của Khách vãng lai (giỏ hàng, `checkout/quote`, `checkout/orders/COD`) chỉ có giới hạn toàn cục; COD có thêm `Idempotency-Key`, chống gửi trùng chứ không chống lạm dụng.
- Chưa xác minh: chưa đặt `trust proxy`, nên sau proxy `req.ip` có thể là IP của proxy.
