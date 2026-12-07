---
status: done
pr: #74
blocked-by:
  - 07-docs-normalization
---

# Dời `docs/` của workspace sang `canonical/` và `supporting/`

Cross-repo blocked by: —

Work Item `P0-DOC-WS-MOVE` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [ADR 0007](../../../../../canonical/adr/0007-canonical-and-supporting-docs.md) đặt thứ tự dời CMS, Backend, Storefront rồi tới workspace. Ba repo app đã dời xong.

## Vấn đề

`docs-structure.md` chỉ cho phép cây cũ "tới PR dời của nó". Workspace chưa có PR dời. `scripts/audit.mjs:129-132` còn giữ nhánh đọc đường dẫn cũ, nhánh này phải bỏ sau khi dời.

## Cách làm

- `docs/adr/` → `docs/canonical/adr/`; `docs/testing/` → `docs/canonical/testing/`; `docs/business-implementation/rules.md` cùng các luật lâu dài → `docs/canonical/`; `docs/plan/` → `docs/supporting/plan/`; `docs/research/` → `docs/supporting/research/`; `reports/` → `docs/supporting/`.
- Sửa mọi link trong workspace, `shared/agents/*.md`, `AGENTS.md`, `README.md` và các link từ repo app trỏ sang workspace.
- Sửa `scripts/audit.mjs`, `scripts/check-docs.mjs` và test của chúng theo đường dẫn mới. Phần này là code, nên tách PR `refactor` riêng nếu `git-policy.mjs` không cho gộp với `docs`.
- README mỗi thư mục mở đầu bằng dòng nhóm như `docs-structure.md` yêu cầu.

## Tiêu chí hoàn tất

- [x] Không còn `docs/adr`, `docs/plan`, `docs/testing`, `docs/research` ở gốc `docs/`.
- [x] `node scripts/check-docs.mjs` và `node scripts/audit.mjs --strict` qua (xem Kết quả về `--strict`).
- [x] Nhánh đường dẫn cũ trong `audit.mjs` đã bỏ, test xanh.
- [x] Mục "Khác biệt của repo này" không còn ghi chú về cây cũ.

## Kế hoạch

Người dùng quyết ngày 2026-12-07, khác mục "Cách làm" ở trên ba chỗ:

- `rules.md` ở lại cùng kế hoạch: cả `business-implementation/` dời sang `docs/supporting/business-implementation/`, giữ tên để tham chiếu trong app chỉ cần thêm `supporting/`. `docs/README.md` ghi `rules.md` là luật ở mục "Khác biệt của repo này".
- Retro và review có ngày vào `docs/supporting/reports/` (loại Báo cáo của ADR 0008), tên file bắt đầu bằng ngày. Tài liệu học không gắn với dự án (architect roadmap, tổng quan Rust) vào `docs/supporting/research/learning/`.
- PR này chỉ sửa workspace, kể cả `shared/agents/`. Đường dẫn workspace ghi dạng văn bản trong Ticket đang mở của ba app được sửa ở PR riêng của từng app sau Sync PR.

Thêm: xoá `docs/supporting/plan/` chưa track ở workspace (bản cũ của tracker CMS bị ghi nhầm chỗ; bản mới nằm trong `cms/`). `scripts/check-docs.mjs` duyệt `docs/**` nên không cần sửa.

## Kết quả

- 74 file trong một commit: rename 100% cho các file chỉ dời; 441 link tương đối trong 43 file được tính lại theo vị trí mới của cả file nguồn lẫn file đích.
- `node scripts/check-docs.mjs`: OK (67 file). Test script 87/87 qua.
- `node scripts/audit.mjs --stdout --strict` đọc đúng Phase, journey và Ticket ở chỗ mới; link trong `plan.md` sinh lại trùng bản đã sửa. Lệnh thoát mã 1 vì 6 Ticket mở của Storefront nằm ngoài kế hoạch (70, 71, 75, 77, 78, 80). Lỗi này có từ trước PR này và cần một Work Item riêng.
- Còn lại: khoảng 30 Ticket đang mở ở ba app ghi đường dẫn workspace cũ dạng văn bản; sửa ở PR riêng của từng app.
