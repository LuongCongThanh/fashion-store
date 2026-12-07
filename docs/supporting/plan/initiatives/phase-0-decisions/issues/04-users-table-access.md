# Ai đang đọc ghi bảng `users` trong Backend

Part of: [Phase 0 không còn việc phải quyết](../map.md)
Type: research
Labels: wayfinder:research
Status: closed
Assignee: chủ dự án
Blocked by: —

## Question

Trong `be-demo/src`, mọi chỗ đọc hoặc ghi Prisma `user` (bảng `users`): module nào, file nào, đọc hay ghi, cột nào, qua Persistence Port hay gọi Prisma thẳng? Ticket nào đang mở (be-demo#30, #53, …) sẽ thêm chỗ đọc mới? Đầu ra là đầu vào cho ticket 05; không đề xuất phương án.

## Resolution

2026-12-01, research. Chi tiết: [04-users-table-access.md](../research/04-users-table-access.md).

- Chỉ module `identity` chạm `users`, qua ba feature, mỗi feature một Persistence Port riêng: `auth` (`AccountRepository`, kể cả hồ sơ Khách hàng), `internal-account` (`StaffAccountRepository`, có SQL `FOR UPDATE`), `access` (`RoleRepository`, tăng `session_version`, có SQL `FOR UPDATE`). `prisma/seed.ts` gọi Prisma thẳng.
- Cột ghi bởi nhiều feature: `session_version` (internal-account, access); `email`, `password_hash`, `phone`, `role`, `email_verified_at` (auth, internal-account khi tạo); `full_name`, `status` (auth tạo, internal-account sửa).
- Module ngoài `identity` chỉ giữ khóa ngoại (14 cột). Không lint hay test nào chặn một feature gọi `tx.user`.
- Ticket mở cần dữ liệu người dùng nhưng chưa nói lấy qua đâu: be-demo#30 (email đã xác minh), #35 (`email_locale`), #36 (xóa và ẩn danh). Spec #57 nói hồ sơ Khách hàng là nơi ghi thứ ba; trong code nó đã nằm trong `auth`.
