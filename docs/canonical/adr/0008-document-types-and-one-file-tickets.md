---
status: accepted
date: 2026-12-07
implementation: partial
supersedes: [0004]
superseded-by: [0009]
---

# Mỗi tài liệu thuộc một trong sáu loại, mỗi Ticket là một file, và không giữ archive trong cây

## Bối cảnh

Đợt rà soát tài liệu ngày 2026-12-07 đếm được khoảng 1000 file Markdown ở bốn repo (Backend 378, CMS 265, Storefront 294, workspace 61). Chỉ khoảng 15% là tài liệu chính thống. Phần còn lại là lịch sử nằm ngay cạnh luật:

- 524 file trong `supporting/plan/tasks/`. [ADR 0004](0004-one-docs-folder-standard.md) cho mỗi Ticket một bộ file (`spec.md`, `plan.md`, `guide.md`, `manifest.md`, `metric.md`, `report.md`, `issues/`), nên một Ticket thường có 3 tới 5 file. Riêng Storefront có 235 file cho 80 Ticket.
- CMS theo dõi việc theo kiểu khác: một thư mục effort chứa hàng chục issue (tối đa 29 file), trạng thái ghi ở dòng `Status:` của từng issue, kèm file riêng như `audit-*.md`, `inventory.md`.
- 141 file trong `supporting/archive/` (Backend 43, CMS 98) không còn áp dụng, trong khi git history đã giữ bản cũ.
- `docs-structure.md` nói thư mục nào giữ gì, nhưng không nói có những loại tài liệu nào, khi nào tạo file mới, khi nào viết vào file có sẵn, và khi nào xoá.

Người dùng thấy rối vì phải lội qua lịch sử mới tới được luật. Ngày 2026-12-07 người dùng chọn: một file mỗi Ticket, xoá archive và chỉ giữ một file chỉ mục, chuyển cả Ticket cũ bằng script, và CMS dùng cùng kiểu Ticket với các repo khác.

## Quyết định

1. **Sáu loại tài liệu.** Mọi file Markdown trong `docs/` thuộc đúng một loại:

   | Loại       | Ở đâu                                                                                            | Tạo file mới khi                                                                   |
   | ---------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
   | Luật       | `canonical/architecture/`, `canonical/conventions/`, `canonical/business/`, `canonical/testing/` | Có một chủ đề luật mới. Luật mới của chủ đề đã có thì viết vào file của chủ đề đó. |
   | ADR        | `canonical/adr/`                                                                                 | Có một quyết định khó đảo ngược.                                                   |
   | Hướng dẫn  | `supporting/guides/`                                                                             | Có một quy trình thao tác tay mới.                                                 |
   | Ticket     | `supporting/plan/tasks/<trạng thái>/`                                                            | Có một đơn vị việc mới.                                                            |
   | Nghiên cứu | `supporting/research/`                                                                           | Có một câu hỏi nghiên cứu mới. Mở đầu bằng ngày và dòng "chỉ tham khảo".           |
   | Báo cáo    | `supporting/reports/`                                                                            | Có một retro, review hay audit có ngày. Không sửa sau khi viết.                    |

   Ngoài sáu loại chỉ có các file `README.md` chỉ mục, `docs/agents/`, và map Initiative trong `supporting/plan/initiatives/`.

2. **Một Ticket là một file** `supporting/plan/tasks/<todo|done|wontfix>/NN-<slug>.md`. Frontmatter giữ `status`, `pr`, `blocked-by` (cùng trường riêng của repo). Thân file có các mục `## Yêu cầu` (vấn đề, phạm vi, tiêu chí hoàn tất), `## Kế hoạch` (thêm khi bắt đầu làm) và `## Kết quả` (thêm khi xong, gồm số đo trước và sau). File Ticket là nguồn gốc của trạng thái.
3. **Việc cần nhiều PR thì chia thành nhiều Ticket**, nối với nhau bằng `blocked-by`. Không còn thư mục `issues/` trong Ticket. Một nhóm Ticket cùng mục tiêu thì gom bằng một Initiative.
4. **CMS dùng cùng kiểu Ticket và cùng bộ trạng thái** với Backend và Storefront (`status` trong frontmatter). Effort và issue đang mở trở thành Ticket.
5. **Không giữ archive trong cây.** Tài liệu hết áp dụng thì xoá. `supporting/archive/README.md` là file duy nhất còn lại: mỗi dòng ghi path cũ, commit cuối có file đó, và một câu nói nó là gì, để xem lại bằng `git show <commit>:<path>`.
6. **Ticket cũ được chuyển bằng script.** Script ghép các file của một Ticket thành một file theo khuôn trên, không viết lại nội dung, và sửa mọi link trỏ tới các file cũ.

## Các phương án đã cân nhắc

- **Giữ thư mục Ticket nhưng tối đa hai file** (`spec.md` và `report.md`): ít phải sửa tooling, nhưng vẫn một thư mục cho mỗi Ticket, và số file chỉ giảm khoảng một nửa.
- **Giữ bộ file Ticket như cũ, chỉ gom archive**: không đụng tooling, nhưng không giải quyết phần lớn số file.
- **Gộp archive thành ít file thay vì xoá**: vẫn giữ lịch sử trong cây, trong khi git đã giữ.
- **Chỉ áp kiểu Ticket mới cho Ticket mới**: ít rủi ro, nhưng hai kiểu song song lâu dài, và tooling phải đọc cả hai mãi.
- **CMS giữ effort và issue**: tooling và `ticket-flow.md` vẫn phải mô tả hai mô hình theo dõi việc.

## Hệ quả

- Thay phần "cùng một bộ file Ticket" và "`spec.md` là nguồn trạng thái" của ADR 0004; ADR 0007 giữ nguyên.
- [ADR 0009](0009-monorepo-pnpm-nx.md) supersedes this ADR's per-repository Ticket placement and synchronization steps. The one-file format and document categories remain; the workspace migration is still partial while Ticket #13 and older app-owned records remain.
- `shared/agents/docs-structure.md`, `shared/agents/ticket-flow.md` và định nghĩa Ticket trong `GLOSSARY.md` phải viết lại theo quyết định này.
- `scripts/audit.mjs` đọc được Ticket một file. Trong lúc chuyển, nó đọc cả hai kiểu; bỏ kiểu thư mục khi repo cuối đã chuyển.
- Pipeline `agent-run` của Storefront (script, agent planner, implementer, reviewer, guard, test) đang ghi `plan.md`, `report.md`, `metric.md` riêng. Pipeline phải đổi sang ghi vào các mục của file Ticket trước khi Ticket của Storefront được chuyển.
- Link từ Phase của workspace và từ các repo khác tới `…/NN-slug/spec.md` phải sửa sang `…/NN-slug.md`.
- Link cũ trong GitHub issue và PR đã đóng sẽ gãy. Nội dung vẫn xem được qua git history.

## Trạng thái triển khai

Chưa bắt đầu. Thứ tự, mỗi bước một PR:

1. Workspace: viết lại `docs-structure.md`, `ticket-flow.md`, `GLOSSARY.md`; `audit.mjs` đọc cả hai kiểu Ticket; script chuyển Ticket và archive. Chạy `scripts/sync.sh --pr`.
2. Storefront: `agent-run` ghi vào file Ticket.
3. Mỗi repo app một PR chuyển Ticket và xoá archive (CMS gồm cả đổi effort và issue sang Ticket).
4. Workspace: chuyển Ticket của chính nó, sửa link trong các Phase, bỏ kiểu thư mục khỏi `audit.mjs`.

Work Item `P0-DOC-CONS-*` trong [Phase 0](../../supporting/business-implementation/phases/phase-0.md).
