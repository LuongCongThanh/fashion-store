---
status: todo
pr:
blocked-by:
  - 12-one-file-ticket-tooling
  - 08-docs-canonical-supporting-move
---

# Workspace chuyển sang Ticket một file và bỏ kiểu thư mục khỏi `audit.mjs`

Cross-repo blocked by: —

Chỉ bắt đầu khi be-demo, CMS và Storefront đã merge PR chuyển Ticket (Work Item `P0-DOC-CONS-BE`, `P0-DOC-CONS-CMS`, `P0-DOC-CONS-SF`). Các Ticket đó chưa viết, nên chưa ghi được ở dòng trên.

Work Item `P0-DOC-CONS-WS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [ADR 0008](../../../../../canonical/adr/0008-document-types-and-one-file-tickets.md).

## Cách làm

1. Chạy `scripts/migrate-tickets.mjs` trên Ticket của workspace (sau workspace#08, ở `docs/supporting/plan/`).
2. Sửa link trong các Phase, `plan.md` và Initiative trỏ tới Ticket của ba repo app sang đường dẫn một file.
3. Bỏ nhánh đọc thư mục Ticket khỏi `audit.mjs` và test của nó.
4. Đặt `implementation: done` cho ADR 0008, bỏ mục thời kỳ chuyển trong `docs-structure.md`.

## Tiêu chí hoàn tất

- [ ] Không còn thư mục Ticket nào ở bốn repo (`find … -path '*/tasks/*/*/spec.md'` rỗng).
- [ ] `node scripts/check-docs.mjs`, `node --test scripts/*.test.mjs` và `node scripts/audit.mjs --strict` qua.
