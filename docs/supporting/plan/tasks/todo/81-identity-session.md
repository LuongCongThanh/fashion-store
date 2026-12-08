---
status: todo
pr:
apps: [cms]
blocked-by:
  - 87-remove-role-screens
  - 88-set-password-page
  - 89-cms-staff-invitations
  - 90-login-surface-and-profile
  - 61-two-fixed-roles
  - 63-link-activation-and-set-password
  - 64-staff-invitations
  - 66-client-surface-header
  - 67-me-for-every-account
---

# Đăng nhập, session và quyền trên API thật

Trước đây: cms#07 issue 02 (trạng thái cũ `needs-triage`), một phần của [79-mvp-api-integration](79-mvp-api-integration.md).

## Yêu cầu

Ticket CMS: [87](87-remove-role-screens.md), [88](88-set-password-page.md), [89](89-cms-staff-invitations.md), [90](90-login-surface-and-profile.md).

Work Item `P2-IDN-CMS`. Hành trình J7 (phần CMS) ở workspace `docs/canonical/testing/critical-journeys.md`.

### Công việc

Nghiệm thu đăng nhập, session và Quyền trên Backend thật sau khi Ticket CMS 12–15 xong; màn hình mới nằm ở các Ticket đó. Accounts và roles đã hoàn tất chuyển cấu trúc (06/09).

### Tiêu chí hoàn tất

- [ ] Đăng nhập, refresh khi access token hết hạn, đăng xuất; refresh lỗi thì về trang đăng nhập, không vòng lặp.
- [ ] Menu và hành động ẩn hoặc khoá theo `permissions` từ `GET /me`; Quản lý shop gọi hành động chỉ Admin được thì Backend trả 403 và CMS hiện lỗi, không đổi dữ liệu (J7).
- [ ] Admin mời Quản lý shop, người được mời đặt mật khẩu từ thư ở Mailpit và đăng nhập được; đổi email, vô hiệu hoá, bật lại chạy đúng trên API thật.
- [ ] Tài khoản Khách hàng đăng nhập CMS nhận lỗi chung như sai mật khẩu (Backend từ chối nhờ `X-Client-Surface`).
- [ ] Quên mật khẩu → link đặt lại → đăng nhập bằng mật khẩu mới; mọi phiên cũ bị đăng xuất.
- [ ] Report ghi Backend revision, lệnh và kết quả.

### Comments

- 2026-12-07: viết lại theo ADR 0022 của be-demo (hai Vai trò cố định, Lời mời, `X-Client-Surface`, `/me`); bỏ tiêu chí gán Vai trò qua API thật.
