---
status: ready-for-agent
pr:
blocked-by: []
---

# `docs:check` cho workspace chạy được ở máy local

Cross-repo blocked by: —

Work Item `P0-FND-WS-DOCS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [retro 01/12/2026](../../../../research/retros/2026-12-01-plan-review-and-phase-0.md) mục 7.

## Vấn đề

Link tài liệu workspace chỉ được kiểm bằng lychee trên CI (`workspace.yml`). Khi tái cấu trúc `docs/business-implementation` ngày 01/12/2026 phải viết script tạm để viết lại và kiểm link. CMS và Storefront đều có `docs:check` chạy local; workspace thì không.

## Cách làm

- `scripts/check-docs.mjs` (Node, không dependency ngoài): kiểm mọi link tương đối và anchor trong `README.md`, `GLOSSARY.md`, `AGENTS.md`, `docs/**/*.md`. Bỏ qua link trong code fence và inline code. Link trỏ vào thư mục repo app (`../be-demo/…`) chỉ kiểm khi thư mục đó có trên máy.
- Anchor tính theo cách GitHub sinh (chữ thường, bỏ dấu câu, giữ chữ có dấu tiếng Việt, đánh số heading trùng).
- Test `scripts/check-docs.test.mjs` (`node --test`).
- `mani.yaml`: không cần (chỉ cho workspace). README mục "Hằng ngày": dòng `node scripts/check-docs.mjs`.
- `workspace.yml`: chạy script này; giữ lychee nếu nó còn kiểm thứ script không kiểm.

## Tiêu chí hoàn tất

- [ ] Script báo đúng một link gãy và một anchor gãy cài thử; trên cây hiện tại báo 0.
- [ ] Test xanh; CI chạy script.
