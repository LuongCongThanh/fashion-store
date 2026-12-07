# Retro: rà soát kế hoạch, Phase 0 và merge (2026-12-01)

Phiên: rà soát `docs/business-implementation` → định nghĩa Feature Done → Phase 0 thành phase Foundation → viết Ticket cho 4 repo → chuẩn hoá tài liệu → review và merge PR → vá lỗ hổng → chuyển Ticket Phase 0 sang `ready-for-agent`.

Mục tiêu của retro: cải tiến **môi trường** (check tự động, steering, navigation) để các lần chạy sau ít bị chặn hơn. Xếp theo mức độ ảnh hưởng, đo bằng số lần agent bị chặn hoặc phải nhờ người dùng chạy lệnh.

## 1. Hook git không chạy được trên Windows

- **Bằng chứng:** 6 lần người dùng phải chạy lệnh bằng `!`; 2 lần auto mode chặn `--no-verify`.
  - Backend: `agents:check` (pre-commit) báo `Expected a regular file: .agents/skills/api-security-review`. Skill được mirror bằng symlink; checkout Windows không có Developer Mode dùng `core.symlinks=false`, nên mọi commit đều fail.
  - Storefront: pre-push chạy toàn bộ `pnpm test`; 8 file test tooling (`scripts/agent-run/*`, `.claude/hooks/*`, `scripts/token-usage.test.ts`) luôn fail trên Windows vì đường dẫn và symlink, nên mọi push đều fail.
  - CI Linux xanh ở mọi lần: hook chặn người làm trên Windows mà không bắt được lỗi thật nào.
- **Nhóm:** Automated checks (guardrail hỏng).
- **Sửa:**
  - Backend: `agents:check` nhận stub symlink khi `core.symlinks=false` (so nội dung đích), hoặc đổi mirror sang bản copy do `agents:sync` sinh.
  - Storefront: sửa 8 file test cho chạy trên Windows (`path.join`, `sep`, không giả định symlink); test thật sự chỉ dành cho POSIX dùng `it.skipIf(process.platform === 'win32')` kèm lý do.
  - Thêm job CI `windows-latest` chạy `agents:check` (Backend) và `pnpm test` (Storefront) để không tái phát.

## 2. Check đỏ hằng ngày không ai thấy; tên check bắt buộc gắn cứng

- **Bằng chứng:**
  - `cross-repo` của workspace đỏ trên `main` từ PR #11; mọi PR workspace sau đó mang check đỏ cho tới khi chạy sync.
  - Sau sync, `pr-title.yml`/`pr-body.yml` gọi reusable workflow nên tên check đổi thành `pr-title / conventional-title`. Branch protection vẫn đòi tên cũ: CMS #103 bị chặn merge, phải sửa protection ở 3 repo bằng tay.
- **Nhóm:** Automated checks, Information access.
- **Sửa:**
  - Khi `shared/` đổi trên `main`, workspace tự chạy `sync.sh` và mở PR đồng bộ cho 3 repo: lệch file thành PR cần merge, không còn là check đỏ không ai đọc.
  - Đưa danh sách check bắt buộc vào một file nguồn (ví dụ `shared/git/required-checks.json`) kèm script áp vào branch protection.
  - Bật thông báo khi workflow hẹn giờ fail.

## 3. Steering mâu thuẫn trong Backend

- **Bằng chứng:**
  - `be-demo/.claude/rules/git-workflow.md`: *"omit task IDs (this personal project does not use a ticket tracker)"*; `docs/agents/git-flow.md` (sync từ workspace): đặt số Ticket ở đầu slug. Agent viết Ticket phải tự báo mâu thuẫn.
  - `be-demo/docs/plan/README.md` chỉ cho `todo | in-progress | done`, còn `docs/agents/triage-labels.md` ghi `ready-for-agent` vào `status`. Đã sửa ở be-demo #179.
- **Nhóm:** Global AGENTS.md, No-ops (steering lỗi thời kéo agent sai hướng).
- **Sửa:** thay câu "omit task IDs…" bằng pointer tới `docs/agents/git-flow.md`, nguồn sự thật duy nhất đã được sync và kiểm tra lệch.

## 4. `scripts/audit.mjs` không có test, chỉ chạy trên Linux

- **Bằng chứng:** trên Windows, `resolveBlocker()` và `locate()` so khớp đường dẫn theo `/`, nên mọi blocker hiện `(?)` và be-demo#30, #53, storefront#33 bị đánh dấu sai là bị chặn. Report sáng sinh trước khi có tag `openapi-v0.7.1` nên cũng sai. Script là nguồn số liệu của cả kế hoạch.
- **Nhóm:** Automated checks.
- **Sửa:** thêm `scripts/audit.test.mjs` (`node --test`) với cây repo giả: blocker cùng repo, blocker chéo repo, Ticket chuyển giữa `todo/` và `done/`, đường dẫn kiểu Windows. Chạy trong workflow `Workspace`, cả trên `windows-latest`.

## 5. Mỗi repo một quy ước Ticket

- **Bằng chứng:** Backend dùng YAML `status`; CMS dùng dòng `Status:` trong issue, có `superseded` và `resolved`; Storefront dùng frontmatter có `kind`, `approved`, `allow-test-changes`; workspace "giống Backend". Ba subagent viết Ticket tốn phần lớn ngân sách để học quy ước.
- **Nhóm:** Navigation.
- **Sửa:** thêm `shared/agents/tickets.md` (được sync) gồm bảng: repo, nơi ghi trạng thái, giá trị hợp lệ, ai chuyển `todo` sang `ready-for-agent`, pointer tới tài liệu gốc của repo. Một dòng pointer trong `AGENTS.md` của workspace.

## 6. Dependabot mở PR nâng major lệch runtime

- **Bằng chứng:** review rồi đóng 4 PR: TypeScript 7 (Nest CLI không build), `@types/node` 26, Docker Node 26 (dự án dùng Node 24), Postgres 19.
- **Nhóm:** Automated checks (cấu hình).
- **Sửa:** trong `.github/dependabot.yml`, `ignore` `version-update:semver-major` cho `node`, `@types/node`, `typescript`, `postgres`. Nâng major làm theo kế hoạch, không qua PR tự động.

## 7. Kiểm tra link tài liệu workspace chỉ có trên CI

- **Bằng chứng:** khi tái cấu trúc `docs/business-implementation` phải viết `relink.py` và `checklinks.py` tạm, vì lychee chỉ chạy trên CI. Storefront và CMS có `docs:check` chạy local; workspace không có.
- **Nhóm:** Automated checks.
- **Sửa:** `scripts/check-docs.mjs` trong workspace kiểm link tương đối và anchor trên `README.md`, `GLOSSARY.md`, `docs/`; thêm task `mani` và gọi trong workflow `Workspace`.

## 8. Chi phí công cụ (nhẹ)

- **Bằng chứng:**
  - 3 subagent viết Ticket, mỗi agent khoảng 260–340 nghìn token, 10–15 phút. Hợp lý với yêu cầu chi tiết; mục 5 giảm phần học quy ước.
  - Agent kết luận sai "CI Backend không chạy e2e" sau khi chỉ grep 8 dòng đầu `ci.yml` (lỗi của agent, không do môi trường).
- **Nhóm:** Tool economy.
- **Sửa:** `docs/testing/quality-gates.md` có bảng "job CI của từng repo", để tra một chỗ thay vì đọc 3 workflow.

## Theo dõi (2026-12-01)

- Mục 1: be-demo#67, storefront#56.
- Mục 2: workspace#03.
- Mục 3: đã sửa ở Backend (`.claude/rules/git-workflow.md` trỏ tới `git-flow.md`).
- Mục 4: workspace#02.
- Mục 5, 8: workspace#04.
- Mục 6: đã sửa (`ignore` major trong `dependabot.yml` của Backend và CMS); bật thêm Dependabot security updates, secret scanning và push protection ở cả 4 repo.
- Mục 7: workspace#05.

## Thứ tự đề xuất

1. Mục 1, 3, 6: nhỏ, sửa ngay, bỏ hẳn việc nhờ người dùng chạy lệnh.
2. Mục 2, 4: guardrail cho workspace.
3. Mục 5, 7, 8: navigation.
