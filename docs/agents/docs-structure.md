# Cấu trúc tài liệu trong monorepo

Workspace và mỗi ứng dụng có `docs/` riêng; tài liệu cấp workspace ở root, tài liệu nghiệp vụ và kỹ thuật riêng ở ứng dụng sở hữu.

## Hai nhóm tài liệu

| Nhóm                     | Thư mục                                                                                        | Vai trò                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **Tài liệu chính thống** | `docs/canonical/`, cùng `DESIGN.md`, `GLOSSARY.md`, `CONTRIBUTING.md` tại root của repo sở hữu | Luật phải tuân theo khi viết code và xây tính năng        |
| **Tài liệu bổ trợ**      | `docs/supporting/`                                                                             | Kế hoạch, nghiên cứu, hướng dẫn và báo cáo; chỉ tham khảo |

Khi tài liệu mâu thuẫn, source/config mô tả hành vi hiện tại; ADR mô tả quyết định; tài liệu bổ trợ không thay thế luật chính thống. Xem [ADR 0007](../canonical/adr/0007-canonical-and-supporting-docs.md).

## Tài liệu agent

- `docs/agents/` ở root giữ quy trình và hướng dẫn chung cho monorepo.
- `apps/<app>/docs/agents/` chỉ giữ hướng dẫn riêng của app; nội dung chung liên kết lên `../../../../docs/agents/`.
- `AGENTS.md` ở root nêu luật workspace. `apps/<app>/AGENTS.md` nêu luật riêng của app và có ưu tiên trong thư mục đó.

## Loại tài liệu

Mỗi file Markdown trong `docs/` thuộc một trong sáu loại theo [ADR 0008](../canonical/adr/0008-document-types-and-one-file-tickets.md):

| Loại       | Vị trí                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------ |
| Luật       | `canonical/architecture/`, `canonical/conventions/`, `canonical/business/`, `canonical/testing/` |
| ADR        | `canonical/adr/NNNN-<slug>.md`                                                                   |
| Hướng dẫn  | `supporting/guides/`                                                                             |
| Ticket     | `supporting/plan/tasks/{todo,done,wontfix}/NN-<slug>.md`                                         |
| Nghiên cứu | `supporting/research/`                                                                           |
| Báo cáo    | `supporting/reports/YYYY-MM-DD-<slug>.md`                                                        |

Ngoài các loại trên, `README.md` là file chỉ mục và `supporting/plan/initiatives/` giữ map điều phối. Tạo thư mục khi có nội dung cần đặt ở đó; không tạo bản sao tài liệu chỉ để đồng bộ.

## Ngôn ngữ

- ADR mới viết bằng tiếng Việt; giữ nguyên ngôn ngữ của ADR cũ khi chỉ cập nhật cấu trúc hoặc trạng thái.
- Tên file và identifier kỹ thuật như mesh, material dùng tiếng Anh viết thường.

## Ticket

Ticket workspace đặt ở `docs/supporting/plan/tasks/`; Ticket của app cũng đặt tại root và ghi app liên quan trong frontmatter `apps`. Một Ticket có thể chạm nhiều app trong cùng PR. Trạng thái chuẩn lấy từ frontmatter của Ticket, không từ bảng chỉ mục.

## Dời tài liệu

Dùng `git mv` cho file được theo dõi; cập nhật mọi link tương đối trong cùng thay đổi. Không để lại bản sao hoặc file chuyển hướng trừ khi chính sách của công cụ yêu cầu một mirror.
