# Module nào sở hữu bảng `users`

Part of: [Phase 0 không còn việc phải quyết](../map.md)
Type: grilling
Labels: wayfinder:grilling
Status: closed
Assignee: chủ dự án
Blocked by: 04

## Question

`identity/auth`, `identity/internal-account` và hồ sơ Khách hàng cùng đọc ghi `users`, trái quy tắc mỗi bảng một module sở hữu (be-demo ADR 0015). Dựa trên ticket 04: module nào sở hữu, các module khác lấy dữ liệu người dùng qua đâu, có tách bảng không? Kết quả là một ADR trong be-demo; be-demo#57 sau đó chuyển code theo ADR.

## Resolution

2026-12-02, grilling với người dùng.

- **Sự thật:** quy tắc sở hữu bảng nằm ở `be-demo/docs/canonical/architecture/02-modules.md` §2 (không phải ADR 0015) và tính theo **module**; bảng đó đã ghi `identity` sở hữu `users`. Theo ticket 04, cả ba nơi ghi (`auth`, `internal-account`, `access`) là feature bên trong `identity`. Tiền đề "trái quy tắc" của câu hỏi không đúng ở cấp module.
- **Chủ sở hữu:** module `identity`. Ba feature giữ ba Persistence Port riêng; không gom về một `identity/account`, không tách bảng.
- **Module khác:** lấy dữ liệu người dùng qua service public của `identity` (đúng §2), không truy vấn thẳng `users`.
- **be-demo#57 thu hẹp:** một ADR xác nhận chủ sở hữu cấp module, và một luật lint hoặc test chặn code ngoài `src/modules/identity` gọi Prisma `user` hoặc SQL thô trên `users`; ngoại lệ duy nhất là `prisma/seed.ts`. Không chuyển code giữa các feature.
- **Chưa quyết ở đây:** `customer_addresses` thuộc module `customer` trong kiến trúc mục tiêu nhưng code đặt ở `identity/auth`. Xử lý khi module `customer` được tạo, không thuộc Phase 0.
