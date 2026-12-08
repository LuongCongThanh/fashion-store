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
- Không merge PR có check bắt buộc đỏ hoặc chưa chạy, kể cả khi GitHub cho admin bỏ qua. Khi người dùng bảo merge, agent xem check trước; check đỏ thì báo và sửa, không merge (workspace#113: #92 vào `dev` với `Affected` đỏ và làm `dev` đỏ).

## Khi nào chạy toàn bộ CI

PR thường không chạy ba bộ test trình duyệt (CMS, Storefront production, E2E full-stack); chúng chạy hằng đêm ([quality gates](../canonical/testing/quality-gates.md#job-ci)). Lần chạy đêm đỏ không chặn được PR đã merge, nên gắn label `ci:full` trước khi merge khi PR:

- đổi luồng người dùng thấy trên trình duyệt: trang, layout, điều hướng, form, đăng nhập, giỏ, checkout;
- nâng dependency có thể đổi cách trang render hoặc build: framework, router, bundler, thư viện UI;
- sửa `e2e/` hoặc cấu hình Playwright.

PR Dependabot của group `framework` (danh sách gói ở `.github/dependabot.yml`) tự chạy toàn bộ, không cần label. Group chỉ nhận version update: security update của Dependabot cho một gói trong group đó nằm ngoài group, nên người duyệt gắn `ci:full` cho nó.

Người đọc kết quả lần chạy đêm trên `dev` (job `CI`, sự kiện `schedule`) là chủ repo, `LuongCongThanh`, mỗi sáng trước khi merge PR đầu tiên trong ngày. Đỏ thì sửa trước khi merge PR khác.

## Hotfix

Chỉ dùng khi production đã chạy từ `main` và có lỗi khẩn cấp; lỗi thường đi `fix/*` vào `dev`.

1. Tạo `hotfix/<slug>` từ `main`, mở PR vào `main`, squash merge sau khi người dùng duyệt.
2. Đồng bộ về `dev` bằng PR `main` → `dev` (tiêu đề `chore(release): sync main into dev`), merge bằng **Create a merge commit**. Đây là ngoại lệ duy nhất của luật squash vào `dev`: squash làm `dev` mất tổ tiên của `main`, release sau sẽ báo lệch commit và dễ conflict giả.
3. Conflict khi đồng bộ thì giải trên một branch từ `dev` có merge `main` vào, không giải trên `main`.

## Bảo vệ branch

`dev` và `main` trên GitHub: bắt buộc PR, check bắt buộc `CI OK`, `PR title and commits`, `PR body`; chặn force push và xoá branch; không bắt buộc review (một người phát triển); không bật linear history vì release và hotfix dùng merge commit.

- **Không ai bypass được**, kể cả admin (`enforce_admins`). Hook của agent chỉ chặn agent tự merge; nó không chặn người merge một PR đỏ (#92). Đổi cấu hình bảo vệ branch là việc **chỉ người** làm (`ticket-flow.md` mục 2).
- `strict: false` (không bắt branch cập nhật theo `dev` trước khi merge) là chủ ý: CI chạy lại khi push lên `dev` và là lưới an toàn; rebase theo `dev` trước khi merge vẫn là việc của người mở PR.
- Đổi tên một check bắt buộc thì cập nhật bảo vệ branch cùng lúc và chạy lại CI cho mọi PR đang mở, để không PR nào merge khi thiếu kết quả của check mới.

## Release

Chỉ release sau khi `dev` xanh và các Release Gate có bằng chứng. Tag release dùng dạng `vX.Y.Z`; không dùng tag để phát hành riêng API Contract.

Chi tiết policy máy kiểm được nằm ở `scripts/git-policy.mjs`, `.github/workflows/` và `.github/pull_request_template.md`.
