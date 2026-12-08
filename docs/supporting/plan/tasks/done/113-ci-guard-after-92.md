---
status: done
pr: '#99'
blocked-by:
---

# Guard `dev` after #92: framework updates, browser suites, hotfix and branch protection

PR Dependabot #92 (28 gói, có Next 16.4.6 → 16.5.0) được merge vào `dev` khi job `Affected` đỏ, vì bảo vệ branch không ràng buộc admin và check bắt buộc `CI OK` vừa được đổi tên ở #96. `dev` đỏ cho tới khi PR #97 (có phần sửa `priority` → `preload`) merge. Người dùng yêu cầu làm ngay trong cuộc trò chuyện ngày 2026-12-08 và chọn: đặt luật trong `docs/agents/git-flow.md` do PR #97 của [workspace#23](../todo/23-one-repo-flows.md) viết lại, ghi độ lệch giữa hai bộ phân loại file vào Ticket riêng ([workspace#114](../todo/114-one-change-classifier.md)), tự động chạy toàn bộ CI cho PR framework, và người dùng là người đọc kết quả chạy đêm.

## Yêu cầu

Phạm vi:

- Dependabot: group `framework` (`next`, `@next/*`, `eslint-config-next`, `react`, `react-dom`, `@types/react`, `@types/react-dom`) tách khỏi `npm-minor-patch`.
- `scripts/ci-changes.mjs` chạy toàn bộ CI, gồm ba bộ test trình duyệt, cho PR Dependabot của group `framework`.
- `docs/agents/git-flow.md`: không merge PR có check bắt buộc đỏ; khi nào gắn `ci:full`, kể cả security update của Dependabot cho gói của group `framework` (group chỉ nhận version update); ai đọc kết quả hằng đêm; luật hotfix với ngoại lệ merge commit cho `main` → `dev`; bảo vệ branch (`enforce_admins`, vì sao `strict: false`, đổi tên check bắt buộc).
- `quality-gates.md` ghi PR framework chạy toàn bộ.
- `docs/agents/ticket-flow.md` bước 6: đóng Ticket trong chính PR của nó, như trước #97 (người dùng chốt ngày 2026-12-08); ngoại lệ của Storefront giữ nguyên.
- Bật `enforce_admins` cho `dev` và `main` là việc **chỉ người** làm (`ticket-flow.md` mục 2); Ticket chỉ ghi lệnh.

Tiêu chí hoàn tất:

- [x] `node --test scripts/*.test.mjs` qua, có test cho `isFrameworkUpdate`.
- [x] `node scripts/check-docs.mjs` qua.
- [x] CI của PR này xanh (PR #99, lần chạy ngày 2026-12-08, gồm cả ba bộ test trình duyệt).

## Kế hoạch

Branch `chore/113-ci-guard`, lúc đầu từ `chore/consolidate-git-tooling` (PR #97); #97 merge trong lúc làm nên branch được rebase lên `dev` và PR nhắm thẳng vào `dev`. Ticket đóng trong chính PR này, theo `ticket-flow.md` bước 6 vừa sửa.

1. Test rồi code `isFrameworkUpdate(headRef)` trong `ci-changes.mjs`; `ci.yml` truyền `HEAD_REF`.
2. Group `framework` trong `.github/dependabot.yml`, đặt trước `npm-minor-patch` vì Dependabot xếp gói vào group đầu tiên khớp.
3. Sửa `docs/agents/git-flow.md` và `quality-gates.md`.
4. Lệnh cho người bật `enforce_admins`:

   ```bash
   gh api -X POST repos/LuongCongThanh/fashion-store/branches/dev/protection/enforce_admins
   gh api -X POST repos/LuongCongThanh/fashion-store/branches/main/protection/enforce_admins
   ```

## Kết quả

- PR #99. Ba tiêu chí đạt: `node --test "scripts/*.test.mjs"` 127/127 (test `isFrameworkUpdate` viết trước, đỏ rồi xanh), `check-docs.mjs` qua, CI của PR xanh gồm cả ba bộ test trình duyệt.
- Review hai trục (Standards, Spec) tìm ra: Ticket đóng trước khi merge theo luật lúc đó, tiêu chí CI đánh dấu trước khi chạy, `blocked-by` cũ, một ví dụ sai trong workspace#114, danh sách gói chép lại trong `git-flow.md`, chưa ghi người đọc kết quả đêm, security update của gói framework không tự chạy toàn bộ CI. Đã sửa hết trong PR này; luật đóng Ticket được đổi lại thành đóng trong chính PR.
- `enforce_admins` chưa bật: việc của người, lệnh ở mục Kế hoạch.
- Tìm thêm: hai bộ phân loại file lệch nhau, ghi thành [workspace#114](../todo/114-one-change-classifier.md). #98 trùng phần sửa `preload` đã vào `dev` qua #97 nên đã đóng.
