---
status: todo
pr:
blocked-by:
  - 07-docs-normalization
---

# Dời `docs/` của workspace sang `canonical/` và `supporting/`

Cross-repo blocked by: —

Work Item `P0-DOC-WS-MOVE` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [ADR 0007](../../../../adr/0007-canonical-and-supporting-docs.md) đặt thứ tự dời CMS, Backend, Storefront rồi tới workspace. Ba repo app đã dời xong.

## Vấn đề

`docs-structure.md` chỉ cho phép cây cũ "tới PR dời của nó". Workspace chưa có PR dời. `scripts/audit.mjs:129-132` còn giữ nhánh đọc đường dẫn cũ, nhánh này phải bỏ sau khi dời.

## Cách làm

- `docs/adr/` → `docs/canonical/adr/`; `docs/testing/` → `docs/canonical/testing/`; `docs/business-implementation/rules.md` cùng các luật lâu dài → `docs/canonical/`; `docs/plan/` → `docs/supporting/plan/`; `docs/research/` → `docs/supporting/research/`; `reports/` → `docs/supporting/`.
- Sửa mọi link trong workspace, `shared/agents/*.md`, `AGENTS.md`, `README.md` và các link từ repo app trỏ sang workspace.
- Sửa `scripts/audit.mjs`, `scripts/check-docs.mjs` và test của chúng theo đường dẫn mới. Phần này là code, nên tách PR `refactor` riêng nếu `git-policy.mjs` không cho gộp với `docs`.
- README mỗi thư mục mở đầu bằng dòng nhóm như `docs-structure.md` yêu cầu.

## Tiêu chí hoàn tất

- [ ] Không còn `docs/adr`, `docs/plan`, `docs/testing`, `docs/research` ở gốc `docs/`.
- [ ] `node scripts/check-docs.mjs` và `node scripts/audit.mjs --strict` qua.
- [ ] Nhánh đường dẫn cũ trong `audit.mjs` đã bỏ, test xanh.
- [ ] Mục "Khác biệt của repo này" không còn ghi chú về cây cũ.
