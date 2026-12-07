# be-demo đang chống lạm dụng endpoint công khai thế nào

Ticket 02 của map [Yêu cầu tư vấn May đo sẵn để làm](../map.md). Chỉ ghi hiện trạng, không đề xuất phương án (đầu vào cho ticket 03).

Nguồn: repo `be-demo` ở commit `9a87b2a`, đọc trực tiếp mã và tài liệu. Đường dẫn dưới đây tính từ gốc `be-demo/`.

## Kết luận ngắn

1. Cơ chế thật sự đang chạy là `@nestjs/throttler` 6.8.0 với bộ đếm trong bộ nhớ của từng process, không dùng Redis (`package.json:58`, `src/app.module.ts:25`). Không có CAPTCHA, honeypot hay khóa tài khoản nào trong mã (tìm `captcha|recaptcha|turnstile|honeypot|lockout` trong `src`, không có kết quả).
2. Tài liệu mô tả một thiết kế khác (Redis, khóa IP + email, fail closed `503`). Mã chưa làm theo. Chính tài liệu thừa nhận điều này ở `docs/canonical/architecture/05-auth-security.md:111` và `:125`.
3. Không có endpoint ghi nào dành cho Khách vãng lai có throttle riêng. Endpoint tra đơn vãng lai (`/orders/lookup`) mới chỉ có trong tài liệu, chưa có trong mã.

## 1. Cơ chế trong mã

### 1.1 Throttle toàn cục theo IP

- `ThrottlerModule.forRoot([{ name: 'default', ttl: 60_000, limit: 20 }])`: 20 request mỗi 60 giây (`src/app.module.ts:25`). Comment ghi đây là "quyết định #11" của `docs/auth-playbook/00-overview.md` (`src/app.module.ts:23-24`); file đó không có trong repo.
- `ThrottlerGuard` được gắn làm `APP_GUARD` (`src/app.module.ts:49-50`), nên áp cho mọi route, kể cả route không khai `@Throttle` (`src/bootstrap/openapi.ts:45-46`).
- Không truyền `storage` vào `forRoot`, nên thư viện dùng kho đếm mặc định trong bộ nhớ. Mã không import Redis ở đâu cả (`grep -i redis src package.json` chỉ ra các comment ADR 0008 ở `src/infrastructure/observability/health/`; `.env.example:54` ghi Redis là `[PLANNED]`).
- Khóa đếm mặc định là `req.ip` đã chuẩn hóa (`node_modules/@nestjs/throttler/dist/throttler.guard.js:154-156`). Mã không đặt `trust proxy` (`src/main.ts:1-24`, `src/bootstrap/configure-app.ts`), nên sau load balancer `req.ip` có thể là IP của proxy. Đây là quan sát từ mã, chưa kiểm ở môi trường deploy.
- Throttle không bật trong phần lớn e2e: `test/support/create-test-app.ts:44-47` thay `ThrottlerGuard` và `EmailThrottlerGuard` bằng stub; chỉ `test/storefront/auth/auth-rate-limiting.e2e-spec.ts` chạy guard thật.

### 1.2 Guard tự viết theo email

- `EmailThrottlerGuard` (`src/modules/identity/auth/storefront/guards/email-throttler.guard.ts`) không kế thừa `ThrottlerGuard` (`:7-11`).
- Đếm bằng một `Map` trong bộ nhớ (`:25`). Ngưỡng: 1 request mỗi 60 giây (`:3-4`, kiểm tra ở `:51`), quá thì trả 429 (`:52`).
- Khóa là `${route}:${email}`, email lấy từ body, chuẩn hóa chữ thường; nếu body không có email thì dùng `req.ip` (`:39-41`).
- Giới hạn đã ghi trong comment: nhiều instance sẽ đếm riêng nên giới hạn thực tế lỏng hơn (`:13-16`).

## 2. Theo từng endpoint công khai (Customer auth)

Tất cả nằm ở `src/modules/identity/auth/storefront/controllers/auth.controller.ts`.

| Endpoint | Throttle | Khóa | Dòng |
| --- | --- | --- | --- |
| `POST /auth/register` | 20/phút | IP | `:34`, `:49-50` |
| `POST /auth/verify-email` | 20/phút | IP; thêm tối đa 5 lần đoán sai mỗi mã, đếm trong DB | `:59-60`; `src/modules/identity/auth/domain/auth-rules.ts:4`, `src/modules/identity/auth/application/email-verification.service.ts:53-58` |
| `POST /auth/resend-verification` | 1/phút | email + route (không có IP, trừ khi thiếu email) | `:72-73` |
| `POST /auth/login` | 5/phút | IP (không theo email) | `:82-83`; test `test/storefront/auth/auth-rate-limiting.e2e-spec.ts:57-72` |
| `POST /auth/google` | 5/phút | IP | `:96-97` |
| `POST /auth/refresh` | 20/phút | IP | `:114-115` |
| `POST /auth/forgot-password` | 1/phút | email + route | `:130-131`; test `auth-rate-limiting.e2e-spec.ts:75-89` |
| `POST /auth/reset-password` | chỉ mức global 20/phút | IP | `:140` (không có decorator riêng) |

Ghi chú:

- Không tìm thấy khóa tài khoản sau nhiều lần đăng nhập sai. Chuỗi "account locked" chỉ xuất hiện trong mô tả Swagger ở `:87`.
- Cả `forgot-password` lẫn `resend-verification` đều trả thông báo chung dù email có tồn tại hay không, để chống dò email (`src/modules/identity/auth/domain/auth-rules.ts:10-17`).

## 3. Endpoint dành cho Khách vãng lai

| Endpoint | Bảo vệ | Dòng |
| --- | --- | --- |
| `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:itemId`, `DELETE /cart/items/:itemId` (giỏ khách, định danh bằng header phiên giỏ, không cần đăng nhập) | Chỉ throttle global 20/phút theo IP, không có `@Throttle` riêng | `src/modules/cart/storefront/controllers/cart.controller.ts:25-54`, `:98-101` |
| `POST /checkout/quote` | Chỉ global 20/phút theo IP; `OptionalCustomerAuthGuard` cho phép không đăng nhập | `src/modules/checkout/storefront/controllers/checkout.controller.ts:18`, `:25` |
| `POST /checkout/orders/COD` | Global 20/phút theo IP; bắt buộc header `Idempotency-Key` (chống gửi lặp, không phải chống lạm dụng) | `checkout.controller.ts:36-42` |
| `POST /orders/lookup` (tra đơn Mã đơn + SĐT) | Chưa có trong mã (không có controller `orders`, `grep lookup src` không ra route). Tài liệu ghi "rate-limit theo IP" | `docs/canonical/architecture/modules/ordering.md:57`; ADR `docs/canonical/adr/0011-guest-identity-by-order-code-and-phone.md:3` |

Không có endpoint ghi nào của Khách vãng lai có throttle riêng, CAPTCHA hay kiểm tra chống bot. `/checkout/orders/COD` là endpoint ghi công khai duy nhất tạo bản ghi có dữ liệu cá nhân (tên, SĐT); mức bảo vệ là throttle global cộng khóa idempotency, như bảng trên.

## 4. Tài liệu và quy tắc

- `docs/canonical/architecture/05-auth-security.md:59-70` (mục 7): rate limiting dùng Redis, fail closed `503` khi Redis lỗi. Bảng khóa giới hạn: đăng nhập IP + email; đăng ký, quên mật khẩu, gửi lại xác thực IP + email; tra đơn vãng lai theo IP (US-401 AC3); tính thử và đặt đơn IP + giỏ. Webhook không bị rate limit chung.
- So với mã: đăng nhập chỉ theo IP (không email); đăng ký chỉ theo IP; quên mật khẩu và gửi lại xác thực chỉ theo email (không IP); tính thử và đặt đơn chỉ theo IP (không giỏ); không có Redis và không có `503`.
- Chính file đó nói phần Redis fail-closed là "yêu cầu/thiết kế mục tiêu" chưa có bằng chứng triển khai (`:125`), và mô tả `ThrottlerModule` toàn cục là "throttling tại app, không phải bằng chứng cho Redis-backed rate limiting" (`:111`). Cùng ý ở `docs/canonical/architecture/02-modules.md:262`.
- `docs/canonical/architecture/03-api.md:10`, `:24`: route công khai bỏ qua AuthGuard nhưng vẫn qua rate limit (Redis, global + theo route) và validation.
- ADR 0008 (`docs/canonical/adr/0008-redis-outage-degrades-not-unready.md:3`) và `docs/canonical/architecture/07-async-events-jobs.md:113-116`: route có rate limit fail closed `503` khi Redis lỗi.
- ADR 0011 (`docs/canonical/adr/0011-guest-identity-by-order-code-and-phone.md:3`): tra cứu sai bị giới hạn theo IP và luôn trả "Không tìm thấy đơn".
- CAPTCHA: không có ADR hay quy tắc nào nhắc tới (tìm `captcha` trong `docs/` của be-demo, không có kết quả).
- Kỹ năng agent `.github/skills/nestjs-best-practices/rules/security-rate-limiting.md` khuyên dùng `@nestjs/throttler` với giới hạn chặt hơn cho auth; đây là gợi ý chung, không phải quy tắc của dự án.

## 5. Điều chưa xác minh

- Cấu hình ở môi trường deploy (WAF, CDN, rate limit ở load balancer): `05-auth-security.md:8` vẽ chuỗi "CDN/WAF → Load balancer → Rate limiting", nhưng không có cấu hình tương ứng trong repo.
- Hành vi `req.ip` sau proxy khi deploy thật.
- Ngưỡng của `/orders/lookup` khi được làm: tài liệu chỉ nói "theo IP", không nêu số.
