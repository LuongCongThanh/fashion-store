# Module nào sở hữu bảng `users`

Part of: [Phase 0 không còn việc phải quyết](../map.md)
Type: grilling
Labels: wayfinder:grilling
Status: open
Assignee:
Blocked by: 04

## Question

`identity/auth`, `identity/internal-account` và hồ sơ Khách hàng cùng đọc ghi `users`, trái quy tắc mỗi bảng một module sở hữu (be-demo ADR 0015). Dựa trên ticket 04: module nào sở hữu, các module khác lấy dữ liệu người dùng qua đâu, có tách bảng không? Kết quả là một ADR trong be-demo; be-demo#57 sau đó chuyển code theo ADR.
