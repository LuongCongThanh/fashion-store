---
status: done
pr: #76
blocked-by:
  - 07-docs-normalization
---

# Viết lại luật tài liệu chung theo ADR 0008

Cross-repo blocked by: —

Work Item `P0-DOC-CONS-RULES` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [ADR 0008](../../../../../canonical/adr/0008-document-types-and-one-file-tickets.md).

## Vấn đề

`shared/agents/docs-structure.md` không nói có những loại tài liệu nào, khi nào tạo file mới, khi nào xoá; và nó cho mỗi Ticket tới 7 loại file. `shared/agents/ticket-flow.md` mô tả bốn kiểu theo dõi việc khác nhau, gồm effort và issue của CMS. Định nghĩa Ticket trong `GLOSSARY.md` gắn với `spec.md`.

## Cách làm

1. `docs-structure.md`:
   - Thêm mục "Loại tài liệu": bảng sáu loại của ADR 0008, chỗ đặt, khi nào tạo file mới, khi nào viết vào file có sẵn.
   - Thay mục `supporting/plan/` bằng khuôn Ticket một file: frontmatter, các mục `## Yêu cầu`, `## Kế hoạch`, `## Kết quả`. Bỏ bảng 7 loại file và `issues/`.
   - Thêm `supporting/reports/` cho báo cáo có ngày.
   - Thay vai trò `supporting/archive/` bằng luật xoá kèm một file chỉ mục, có dòng mẫu.
2. `ticket-flow.md`:
   - Bảng trạng thái: một kiểu chung cho Backend, CMS, Storefront; giữ ngoại lệ `review` của Storefront.
   - Bước 3, 7, 9: viết vào các mục của file Ticket thay vì `plan.md`, `report.md`; `git mv` file thay vì thư mục; việc nhiều PR thì chia Ticket.
3. `GLOSSARY.md`: định nghĩa Ticket theo file Ticket.
4. Ghi rõ thời kỳ chuyển: Ticket kiểu thư mục còn hợp lệ cho tới PR chuyển của repo đó.

## Ngoài phạm vi

- Sửa `audit.mjs` và viết script chuyển: workspace#12.
- Chuyển Ticket của bất kỳ repo nào.

## Tiêu chí hoàn tất

- [x] Ba file trên khớp ADR 0008; không còn nhắc `plan.md`, `report.md`, `issues/` như luật hiện hành, trừ mục thời kỳ chuyển.
- [x] `node scripts/check-docs.mjs` qua.
- [ ] Sau khi merge, người dùng chạy (hoặc cho phép chạy) `bash scripts/sync.sh --pr`.
