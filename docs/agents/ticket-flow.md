# Quy trình Ticket

Ticket là đơn vị công việc có số; một Ticket được thực hiện trong một PR. Ticket workspace và Ticket của ba app đều nằm tại `docs/supporting/plan/tasks/` ở root.

## Trạng thái

`todo → ready-for-agent → in-progress → done`, hoặc `wontfix`.

| Trạng thái        | Quyền                                      |
| ----------------- | ------------------------------------------ |
| `todo`            | Người viết Ticket                          |
| `ready-for-agent` | Chỉ người duyệt                            |
| `in-progress`     | Agent bắt đầu thực hiện                    |
| `done`            | Agent cập nhật sau khi PR đã merge         |
| `wontfix`         | Chỉ người quyết định; ghi lý do vào Ticket |

Mỗi Ticket là một file `NN-<slug>.md` trong thư mục trạng thái tương ứng. Frontmatter ghi `status`, `pr`, `blocked-by`; Ticket của app ghi thêm `apps: [backend]`, `[cms]`, `[storefront]` hoặc danh sách nhiều app. Ticket workspace không cần `apps`.

## Quyền và thứ tự

- Chỉ người chuyển Ticket từ `todo` sang `ready-for-agent`, quyết định `wontfix`, duyệt PR trước khi merge và cho phép release.
- Agent chỉ bắt đầu khi Ticket ở `ready-for-agent` và mọi `blocked-by` đã `done`.
- Dùng `blocked-by` cho phụ thuộc giữa các Ticket trong cùng repository. Vì toàn bộ app ở cùng monorepo, không dùng cross-repository blocker.
- Mỗi Ticket có một PR; tách việc thành nhiều Ticket khi cần các PR độc lập hoặc reviewable.
- Một thay đổi API Contract và các consumer cần cập nhật nằm trong cùng Ticket/PR. Xem [workspace guide](workspace.md).

## Thực hiện

1. Đọc Ticket, tiêu chí nghiệm thu, tài liệu chính thống và `AGENTS.md` của các app bị ảnh hưởng.
2. Kiểm tra trạng thái Ticket và `blocked-by`; xác nhận phạm vi `apps`.
3. Đặt `in-progress`, ghi kế hoạch ngắn vào Ticket, rồi thực hiện theo quy ước từng app.
4. Chạy kiểm tra hẹp nhất trước; sau đó chạy các gate root/app phù hợp. Không đánh dấu kiểm tra chưa chạy là đạt.
5. Mở PR vào `dev` khi được yêu cầu. Chỉ merge sau khi người dùng đã xem PR và cho phép.
6. Sau khi PR merge, cập nhật `pr`, `status: done`, kết quả và bảng chỉ mục trong cùng quy trình đóng Ticket.

`docs/supporting/plan/README.md` là chỉ mục, không phải nguồn trạng thái. Release plan và điều kiện Feature Done nằm trong `docs/supporting/business-implementation/`.
