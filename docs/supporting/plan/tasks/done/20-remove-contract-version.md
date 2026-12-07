---
status: done
pr: "#91"
blocked-by:
  - 19-root-git-tooling
---

# Remove the Contract Version tooling and the leftover app .github files

Một phần của [workspace#18](../todo/18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- Xoá `openapi-version.yml`, `openapi-release.yml` của Backend, `contract-bump.yml` và `scripts/contract-bump.sh` của CMS và Storefront, `next-contract-version.sh` và script chỉ phục vụ chúng.
- `audit.mjs` không còn đọc tag `openapi-v*`.
- Tag và release `openapi-v*` trên GitHub được **giữ** làm lịch sử (người dùng chốt ngày 2026-12-07); chỉ bỏ tooling.
- `apps/*/.github` còn lại (PR template và Dependabot đã về root ở workspace#19): CODEOWNERS về một bản ở root; issue template của CMS về root. `copilot-instructions.md`, `instructions/` và `skills/` là mirror cấu hình agent (Backend `agents:check` kiểm chúng) nên đi cùng [workspace#21](../todo/21-root-skills.md).

Tiêu chí hoàn tất:

- [x] `apps/*/.github/workflows/` không còn.
- [x] `node scripts/audit.mjs --strict` không đọc tag; test của nó qua.

## Kế hoạch

1. Xoá `openapi-version.yml`, `openapi-release.yml`, `next-contract-version.sh` của Backend và `contract-bump.yml`, `contract-bump.sh` của CMS, Storefront. Giữ `check-dependency-contract.sh` (job `contract-guard` vẫn dùng).
2. `audit.mjs`: bỏ đọc tag và dòng Contract Version của báo cáo; ô `CONTRACT` của Phase là `done` (mọi app dùng contract trên `dev`); blocker `openapi-vX.Y.Z` coi là xong. Bỏ `fetch-depth: 0` của job `cross-repo`.
3. `.github/CODEOWNERS` ở root thay hai bản của app; issue template của CMS về `.github/ISSUE_TEMPLATE/` với ô chọn App.
4. Sửa tài liệu trỏ tới file đã xoá (`CONTRIBUTING.md`, `docs/README.md` của Backend, `http-session.md`, `api-integration.md`, comment trong `write-openapi.ts`).

## Kết quả

- PR #91. Hai tiêu chí đạt: `apps/*/.github/workflows/` không còn; `audit.mjs` không đọc tag và `node --test "scripts/*.test.mjs"` 96/96.
- `node scripts/audit.mjs --strict` vẫn exit 1 vì 6 Ticket mở nằm ngoài kế hoạch; trên `dev` cũng vậy, không liên quan tới tag.
- Tag và release `openapi-v*` giữ nguyên. Mirror cấu hình agent trong `apps/*/.github` (`copilot-instructions.md`, `instructions/`, `skills/`) đi cùng workspace#21.
