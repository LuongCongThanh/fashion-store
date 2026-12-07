---
status: todo
pr:
blocked-by:
  - 08-docs-canonical-supporting-move
---

# Dịch `docs/supporting/business-implementation/` sang tiếng Việt

Cross-repo blocked by: —

Work Item `P0-DOC-WS-LANG` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: đợt rà soát tài liệu ngày 07/12/2026; luật ngôn ngữ của [ADR 0007](../../../../../canonical/adr/0007-canonical-and-supporting-docs.md) và `shared/agents/docs-structure.md` mục Ngôn ngữ.

## Vấn đề

Lời văn tài liệu phải viết tiếng Việt, nhưng gần như toàn bộ `docs/supporting/business-implementation/` vẫn viết tiếng Anh (khoảng 15.000 từ): `README.md`, `rules.md`, `roadmap.md`, `decisions.md`, `features.md`, `phases/phase-0.md` tới `phase-5.md`. `plan.md` do `scripts/audit.mjs` sinh ra và đã viết tiếng Việt.

## Cách làm

1. Làm sau workspace#08, vì Ticket đó dời các file này. Dịch ngay trên đường dẫn mới.
2. Dịch lời văn, mô tả cột "Work" trong Work breakdown, checklist và ghi chú. Giữ nguyên ID (`P0-…`, `F01`, `J0`), link, thuật ngữ trong `GLOSSARY.md`, lệnh và path.
3. `scripts/audit.mjs` đọc một số chữ cố định: heading `## Work breakdown`, `## Phase exit checklist`, `## Production go-live checklist`, giá trị `yes` ở cột carry-over, bảng Feature trong `features.md`, và chữ `chạy được` trong bảng journey. Giữ nguyên các chữ này, hoặc đổi `audit.mjs` cùng test của nó trong một PR `refactor` riêng, trước PR dịch.
4. Không dịch `reports/` (report có ngày là bản ghi lịch sử).

## Ngoài phạm vi

- Đổi nội dung kế hoạch, Phase hay Work Item.
- Dịch retro trong `research/retros/`.

## Tiêu chí hoàn tất

- [ ] Các file trong mục Vấn đề viết tiếng Việt; thuật ngữ theo `GLOSSARY.md`.
- [ ] `node scripts/audit.mjs` sinh ra `plan.md` giống hệt trước khi dịch, trừ phần mô tả Work Item.
- [ ] `node scripts/check-docs.mjs` và `node --test scripts/*.test.mjs` qua.
