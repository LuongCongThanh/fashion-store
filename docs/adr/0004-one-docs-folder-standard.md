---
status: accepted
date: 2026-11-29
implementation: done
supersedes: []
superseded-by: [0007, 0008]
---

# One `docs/` folder standard for every repository

## Bối cảnh

The Backend, CMS and Storefront grew their `docs/` folders separately, so the same kind of document lived under different names: code conventions in `convention/`, `guides/` or `agents/code-conventions.md`; plans in `plan/`, `plans/` or `storefront/plan/`; large plans in `wayfinding/` or `plans/<topic>/`. An agent or person moving between repositories had to relearn where things are, and the shared skills could not point at one path.

## Quyết định

We fixed one layout, written in `shared/agents/docs-structure.md` and synced into each repository's `docs/agents/`. Every repository uses the same folder names and the same Ticket file set. (Ghi chú 2026-12-07: bộ file Ticket thay bởi ADR 0008: mỗi Ticket là một file.) Each repository's `docs/README.md` lists what only it has. ~~Content and its language stay as each repository wrote them.~~ Thay bởi ADR 0007 (2026-12-04): lời văn tài liệu viết tiếng Việt. ADR 0007 cũng thay phần cây thư mục.

## Các phương án đã cân nhắc

- **Leave each repository's layout alone and only index it**: no moves, but the shared skills and cross-repository work would still need a different path per repository.
- **One standard, folders created only when needed (chosen)**: one set of names. A repository with no content for a folder simply leaves the folder out.
- **One standard with every folder always present**: easier to check, but it creates empty folders and placeholder files that say nothing.

## Hệ quả

- Moving the documents breaks links in old GitHub issues and PRs. Links inside the repositories are fixed in the same PR, and no redirect files are left behind.
- A Ticket's `spec.md` is the source of its status in every repository. (Ghi chú 2026-12-07: thay bởi ADR 0008: file Ticket là nguồn trạng thái.)
- Only the Storefront checks its docs automatically today (`docs:check`). A check for the other repositories is separate work. (Ghi chú 2026-12-07: CMS có `docs:check`, workspace có `scripts/check-docs.mjs`.)
