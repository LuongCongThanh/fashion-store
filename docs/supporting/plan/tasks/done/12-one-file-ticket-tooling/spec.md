---
status: done
pr: #77
blocked-by:
  - 11-docs-types-and-ticket-rules
---

# `audit.mjs` đọc Ticket một file, và script chuyển Ticket cùng archive

Cross-repo blocked by: —

Work Item `P0-DOC-CONS-TOOL` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [ADR 0008](../../../../../canonical/adr/0008-document-types-and-one-file-tickets.md).

## Vấn đề

`scripts/audit.mjs` chỉ đọc `tasks/<trạng thái>/NN-slug/spec.md` và `issues/*.md` (`resolveBlocker`, cách liệt kê Ticket, link `[repo#NN]`). Ba repo app cần một cách chuyển hàng trăm Ticket và xoá archive mà không mất nội dung.

## Cách làm

1. `audit.mjs` đọc cả `tasks/<trạng thái>/NN-slug.md` lẫn thư mục cũ; `resolveBlocker` và tra `repo#NN` tìm cả hai. Test cho cả hai kiểu, chạy được trên Windows như test hiện có.
2. `scripts/migrate-tickets.mjs <repo>`:
   - Mỗi thư mục Ticket thành một file `NN-slug.md`: frontmatter của `spec.md`; thân `spec.md` vào `## Yêu cầu`; `guide.md`, `manifest.md`, `plan.md` vào `## Kế hoạch` (mỗi file một mục con); `report.md`, `metric.md` vào `## Kết quả`; file khác thành mục con có tên file. Không viết lại câu chữ; heading bên trong lùi một cấp.
   - Ticket **mở** có `issues/`: in danh sách để người chia thành Ticket, không tự chia. Ticket đã đóng có `issues/`: gộp các issue vào mục `## Issue` (lịch sử, không cần chia).
   - Sửa mọi link tương đối trong repo trỏ tới file cũ (`…/NN-slug/spec.md` → `…/NN-slug.md`, `…/report.md` → `…/NN-slug.md#kết-quả`, …).
   - `--archive`: xoá `supporting/archive/` và viết `supporting/archive/README.md`, mỗi dòng là path, commit cuối có file đó (`git log -1 --format=%h -- <path>`) và câu đầu của file.
   - `--dry-run` in kế hoạch mà không ghi gì.
3. Test cho script trên một repo giả có đủ các trường hợp: Ticket một file, đủ 7 loại file, có `issues/`, link tới `report.md`.

## Ngoài phạm vi

- Chạy script trên repo app (mỗi repo một Ticket riêng).
- Bỏ kiểu thư mục khỏi `audit.mjs`: workspace#13.

## Tiêu chí hoàn tất

- [x] `node --test scripts/*.test.mjs` qua.
- [x] `--dry-run` trên ba repo app chạy hết, không lỗi, và in số file trước và sau.
- [x] `node scripts/audit.mjs --stdout` cho kết quả như trước khi đổi.
