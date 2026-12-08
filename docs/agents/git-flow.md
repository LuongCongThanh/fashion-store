# Git flow của monorepo

Một Git flow áp dụng cho toàn repo. Thay đổi ở một hay nhiều app vẫn dùng cùng nhánh và cùng PR.

## Branch và PR

- `dev` là nhánh tích hợp; `main` nhận bản release từ `dev`.
- Tạo `feature/<NN>-<slug>`, `fix/<NN>-<slug>`, `chore/<NN>-<slug>` hoặc `docs/<NN>-<slug>` từ `dev`; PR nhắm vào `dev`.
- Dùng Conventional Commits; scope hợp lệ gồm `backend`, `cms`, `storefront`, `api-contract`, `e2e`, `repo`, `docs`.
- Workflow PR, template, hooks và policy nằm một lần tại root (`.github/`, `.husky/`, `scripts/`).
- CI là `.github/workflows/ci.yml`: chỉ chạy job mà file thay đổi cần (`scripts/ci-changes.mjs`), job không cần thì skip. Check bắt buộc trên `dev` và `main`: `CI OK` (gom mọi job của `ci.yml`), `PR title and commits` và `PR body` (của `pr.yml`) (workspace#111).
- Một PR được chạm nhiều app nếu cần để giữ API Contract và consumer đồng bộ.

## Commit và an toàn

- Không commit hay push thẳng vào `dev` hoặc `main`.
- Không đưa tên công cụ/model/agent hoặc AI attribution vào commit, PR title/body hay review.
- Không commit, push, tạo PR, rebase hoặc merge nếu người dùng chưa yêu cầu thao tác tương ứng.
- Người dùng phải duyệt trước khi merge. PR thường squash-merge vào `dev`; release `dev` → `main` dùng merge commit.

## Release

Chỉ release sau khi `dev` xanh và các Release Gate có bằng chứng. Tag release dùng dạng `vX.Y.Z`; không dùng tag để phát hành riêng API Contract.

Chi tiết policy máy kiểm được nằm ở `scripts/git-policy.mjs`, `.github/workflows/` và `.github/pull_request_template.md`.
