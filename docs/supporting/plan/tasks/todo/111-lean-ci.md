---
status: in-progress
pr:
blocked-by:
  - 24-move-app-tickets
---

# Run only the CI a change needs

Người dùng thấy CI quá nhiều, trùng lặp và chờ lâu. Một PR đổi Backend sinh 22 job trong 9 workflow, nhiều hơn 20 job mà tài khoản chạy được cùng lúc. Các quyết định được chốt khi grill với người dùng ngày 2026-12-08, và người dùng duyệt làm ngay.

## Yêu cầu

Phạm vi:

- Chọn job theo file thay đổi, không theo label. File `.md` và skill đã cài không build hay test gì. Với file code, `nx show projects --affected --files` cho biết app nào bị ảnh hưởng. Label `ci:full` chỉ dùng để chạy thêm, không bao giờ để bớt.
- Gộp `ci.yml`, `ci-backend.yml`, `ci-cms.yml`, `ci-storefront.yml`, `e2e.yml`, `workspace.yml` thành một `ci.yml` có job gom `CI OK`.
- Gộp `pr-title.yml`, `pr-body.yml`, `pr-metadata.yml` và job commit-message-policy thành `pr.yml`. Danh sách commit type chỉ còn ở `scripts/git-policy.mjs`.
- Ba job Windows thành một. Job này chỉ chạy phần của workspace và `test:windows` của app bị ảnh hưởng.
- Bỏ sync cấu hình agent của Backend (`sync-agent-configs.mjs`, `agents:*`). `scripts/skills.mjs` ở root kiểm và copy skill mirror và hook Codex của mọi app.
- Gộp contract-guard và contract-diff thành một job `API Contract`, chỉ cài oasdiff một lần.
- Bỏ lychee của Backend: `check-docs.mjs` ở root kiểm cả Markdown của Backend. Khi grill, người dùng chốt một công cụ kiểm link cho cả ba app. Nhưng `check-docs.mjs` đọc doc của CMS thì báo 42 link trỏ sang repo cũ, nên CMS và Storefront tạm giữ `docs:check`; việc gộp nốt là [workspace#112](112-one-link-checker.md).
- Bỏ `knip` khỏi CI vì job này chưa bao giờ chặn merge.
- Chuyển `dependency-review` lên root. Nâng `checkout` và `setup-node` của Storefront từ v4 lên v7, như các job khác (`upload-artifact` vẫn ở v4 trong mọi job).
- Journeys chạy trên PR có đổi code của một app hoặc `e2e/`, và chạy hằng đêm.
- Check bắt buộc cho `dev` và `main`: `CI OK`, `PR title and commits`, `PR body`. Ruleset do người tạo sau khi workflow mới chạy xanh.

Tiêu chí hoàn tất:

- [ ] `.github/workflows/` chỉ còn `ci.yml` và `pr.yml`; actionlint không báo lỗi.
- [ ] PR chỉ sửa doc chỉ chạy `Changes`, `Docs and format`, `API Contract` và `CI OK`.
- [ ] `node --test scripts/*.test.mjs`, `node scripts/skills.mjs check`, `node scripts/check-docs.mjs`, `docs:check` của CMS và Storefront qua.
- [ ] CI của PR này xanh.

## Kế hoạch

Branch `chore/111-lean-ci` từ `origin/dev` (sau khi PR #95 của Ticket 24 merge).

1. `scripts/ci-changes.mjs` cùng test của nó: từ file thay đổi in ra job cần chạy.
2. `ci.yml` và `pr.yml` mới; xoá tám workflow cũ.
3. Mở rộng `skills.mjs` cho mirror của app; xoá sync của Backend; sửa pre-commit và `doctor.mjs`.
4. Mở rộng `check-docs.mjs` cho Markdown của Backend.
5. Sửa doc: `quality-gates.md`, `git-flow.md` (bản ở `shared/` và ba bản chép), doc agent và CONTRIBUTING của Backend, CONTRIBUTING của CMS và Storefront, ghi chú vào ADR 0014 của Backend.
