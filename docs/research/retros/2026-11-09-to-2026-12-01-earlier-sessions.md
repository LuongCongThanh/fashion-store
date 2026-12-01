# Retro: các phiên trước (2026-11-09 → 2026-12-01)

Nguồn: 17 session log trong `~/.claude/projects/` (`e--my-doc-project-fashion-store-cms`: 16 phiên, chủ yếu ở CMS; `E--my-doc-project-FT`: 1 phiên ở workspace). Không gồm phiên 2026-12-01 chiều, đã có retro riêng: [rà soát kế hoạch và Phase 0](2026-12-01-plan-review-and-phase-0.md).

Nội dung các phiên: review và merge chuỗi PR UI CMS, siết ESLint/Prettier, prototype dashboard, `npm audit`, migrate cây thư mục CMS (cms#06), cài `mise`/`mani` cho workspace.

Xếp theo mức độ ảnh hưởng: số lần lặp lại, số lần agent bị chặn, và số lần người dùng phải can thiệp.

## 1. Hook kiểm PR body của CMS chặn sai, và skill `pr` lệch template

- **Bằng chứng:** khoảng 25 lần `PreToolUse:Bash hook error` trong 9 phiên.
  - `PR body file không tồn tại: $S/pr-body.md`, `$F`, `$TMP/b2.md`, `/c/Users/SMD415~2/.../pr47.md`. File có thật; `.claude/hooks/pr-body-guard.py` đọc đường dẫn theo đúng chữ trong lệnh: không mở rộng biến shell, không đổi đường dẫn Git Bash `/c/...` sang Windows, không theo `cd ... &&` ở đầu lệnh.
  - `Missing section: # 🏷️ Type`, `## 📌 Summary`…: skill `pr` cấp người dùng (`~/.claude/skills/pr/SKILL.md`) sinh body theo mẫu `## Summary / ## Evidence`, khác template của repo. Agent viết theo skill, hook chặn, agent sửa lại: lặp lại ở gần như mọi lần mở PR.
  - Nay repo đã có check bắt buộc trên CI (`pr-body / template-sections`) và `scripts/git-policy.mjs pr <file>` dùng chung cho 4 repo: hook là lớp kiểm thứ hai, lại là lớp hỏng.
- **Nhóm:** Automated checks (guardrail chặn sai), Coding standards (hai nguồn template).
- **Sửa:**
  - Bỏ `pr-body-guard.py` khỏi CMS; CI là nguồn kiểm duy nhất. Nếu muốn giữ kiểm local: hook chỉ gọi `node scripts/git-policy.mjs pr <file>`, và khi đường dẫn có `$` thì báo "dùng đường dẫn tuyệt đối" thay vì "file không tồn tại".
  - Sửa skill `pr` cấp người dùng: repo có `.github/pull_request_template.md` thì viết theo template đó, kiểm bằng `node scripts/git-policy.mjs pr <file>` trước khi `gh pr create --body-file <đường dẫn tuyệt đối>`; mẫu `Summary/Evidence` chỉ dùng khi repo không có template.

## 2. Môi trường Windows: hook, PATH và auto mode

- **Bằng chứng:**
  - Phiên workspace (`088023e4`): `mani: The term 'mani' is not recognized`, `mise ERROR No version is set for shim: mani`, profile PowerShell gọi `mise` trước khi có trong PATH; 4 lần auto mode chặn (2 `Undermining Oversight`, 2 `Destructive or Unwanted Actions`); người dùng phải tự chạy lệnh bằng `!`.
  - Các phiên CMS: 4 lần chặn `Git Destructive` / `Irreversible Local Destruction` (xoá branch, `rm`).
  - Cùng nguyên nhân gốc với mục 1 của retro phiên 2026-12-01 (symlink, test tooling chỉ chạy trên POSIX).
- **Nhóm:** Automated checks, Information access.
- **Sửa:**
  - Thêm `scripts/doctor` (hoặc task `mani run doctor`) kiểm `mise`, `mani`, `mprocs`, phiên bản Node từng repo, `core.symlinks`, Developer Mode, và in đúng lệnh sửa. README trỏ tới nó ở mục cài đặt.
  - Các mục sửa hook trong retro phiên 2026-12-01 (mục 1) giải quyết phần còn lại.

## 3. Quy trình PR gây bất ngờ: draft và thứ tự merge PR chồng nhau

- **Bằng chứng (`03b52e81`):** 14 PR được mở ở trạng thái draft; người dùng hỏi *"vì sao lại draft trên các PR vậy. Tôi sẽ merged hết vào dev thì không có dùng draft"*. Khi merge chuỗi PR chồng nhau, người dùng phải dừng agent: *"ủa sao không merged từ #37 xuống dần… rồi đến #27 mới merged vào dev"*.
- `shared/agents/git-flow.md` không nói gì về draft hay PR chồng nhau.
- **Nhóm:** Global AGENTS.md (quy ước thiếu).
- **Sửa:** thêm vào `shared/agents/git-flow.md` (được sync xuống mọi repo):
  - PR mở ở trạng thái ready for review.
  - PR chồng nhau (PR sau lấy branch của PR trước làm base) merge từ PR có base là `dev` trước, rồi đổi base của PR kế tiếp sang `dev` và rebase, lần lượt tới hết chuỗi.

## 4. Không có `CLAUDE.md` cấp người dùng: ngôn ngữ trả lời

- **Bằng chứng:** 3 lần người dùng phải nhắn *"giải thích bằng tiếng việt"* sau khi skill thiết kế trả lời bằng tiếng Anh (`7af1a5ae`, `3e674fa5`). `~/.claude/CLAUDE.md` không tồn tại.
- **Nhóm:** Global AGENTS.md.
- **Sửa:** tạo `~/.claude/CLAUDE.md` một dòng: trả lời người dùng bằng tiếng Việt; code, commit và tài liệu repo theo ngôn ngữ của từng repo.

## 5. Shell trên Windows: mã hoá và quoting

- **Bằng chứng:**
  - `PYTHONIOENCODING=...` được gõ trước lệnh Python 19 lần trong một phiên (`4548f2db`) để in được tiếng Việt.
  - Lỗi quoting lặp lại: `unexpected EOF while looking for matching ''`, backtick PowerShell chạy qua bash, `sed: unknown option to 's'` (đường dẫn có `/` trong biểu thức), `SyntaxWarning: "\." is an invalid escape sequence` (heredoc ăn mất escape).
- **Nhóm:** Tool economy.
- **Sửa:**
  - Thêm `"env": { "PYTHONUTF8": "1" }` vào `~/.claude/settings.json`.
  - Quy ước cho agent (trong `CLAUDE.md` cấp người dùng): script nhiều dòng thì ghi ra file bằng công cụ Write rồi chạy, không nhét vào heredoc hay `python -c`.

## 6. Test chậm, timeout không ổn định

- **Bằng chứng:**
  - `eslint.config.spec.ts`: 131 test, khoảng 9,4 giây; nhiều lần một case fail vì `Test timed out in 5000ms` (`265fa9f9`, `4548f2db`), qua lần chạy sau lại xanh.
  - `ProductListView.spec.ts`: một case 11 giây, timeout trên Windows.
- **Nhóm:** Automated checks (check không đáng tin thì bị bỏ qua).
- **Sửa:** đặt timeout riêng cho `eslint.config.spec.ts` (hoặc gom các case vào ít lần `lintText` hơn); tìm nguyên nhân case 11 giây của `ProductListView.spec.ts` (fake timer, render thừa) thay vì tăng timeout chung.

## 7. Kiểm thử trên trình duyệt: không có lối tắt đăng nhập, ảnh chụp bị chặn

- **Bằng chứng:**
  - Playwright MCP: `"input[type=email]" does not match any elements`, `Timeout 30000ms… waiting for locator('input[name=email]')`, `header button`: agent đoán selector trang đăng nhập nhiều lần.
  - `File access denied: …\scratchpad\dash-A.png is outside allowed roots`.
  - Cách bật mock auth (`VITE_MOCK_AUTH`) chỉ được ghi trong Ticket đã xong (`docs/plan/tasks/done/02-login-page/`), không có tài liệu sống nào trỏ tới.
- **Nhóm:** Navigation, Information access.
- **Sửa:**
  - `cms/docs/testing/` thêm mục "chạy CMS local để kiểm tra giao diện": lệnh, `VITE_MOCK_AUTH`, tài khoản, selector ổn định của trang đăng nhập; `AGENTS.md` của CMS thêm một dòng pointer.
  - Cấu hình Playwright MCP lưu ảnh vào thư mục trong repo (ví dụ `.playwright-mcp/`, đã có trong repo) để nằm trong allowed roots.

## 8. Chi phí công cụ: grill cho việc đơn giản

- **Bằng chứng:** `grill-with-docs` (nạp 3 skill, buộc hỏi đáp theo vòng) được gọi cho các yêu cầu không có quyết định: *"chạy npm audit và fix hết"*, *"làm tới đâu rồi"*, *"hãy cài giúp tôi"*; có lần nạp lại skill đã nạp (`Skill … is already loaded above`).
- **Nhóm:** Tool economy.
- **Sửa:** dùng `grill-with-docs` khi cần chốt quyết định; câu hỏi tiến độ dùng `node scripts/audit.mjs --stdout` hoặc `mani run status --all`; việc thao tác (cài, audit, merge) nhắn trực tiếp.

## Thứ tự đề xuất

1. Mục 1, 4, 5: sửa trong vài phút, bỏ được lỗi lặp lại nhiều nhất (PR body, tiếng Việt, mã hoá).
2. Mục 3: thêm hai quy ước vào `git-flow.md` rồi sync.
3. Mục 2, 6, 7: guardrail và tài liệu kiểm thử.
4. Mục 8: thói quen dùng skill, không cần sửa môi trường.

## Theo dõi (2026-12-01)

- Mục 2: workspace#06.
- Mục 3: workspace#04.
- Mục 6: cms#08/04.
- Mục 7: cms#08/05.
- Mục 8: thói quen dùng skill, không có Ticket.

## Đã áp dụng (2026-12-01)

- Mục 1: gỡ hook `pr-body-guard.py` ở CMS (fashion-store-cms #105); skill `pr` cấp người dùng viết theo template của repo, kiểm bằng `scripts/git-policy.mjs`, dùng đường dẫn tuyệt đối, PR không ở dạng draft.
- Mục 4: `~/.claude/settings.json` đặt `"language": "vietnamese"`, thiết lập có sẵn thay cho một dòng trong `CLAUDE.md`.
- Mục 5: `~/.claude/settings.json` đặt `env.PYTHONUTF8=1`; `~/.claude/CLAUDE.md` có một dòng: script nhiều dòng ghi ra file rồi chạy.
- Phát hiện thêm khi sửa: `autoMode.environment` trong `~/.claude/settings.json` còn mô tả một dự án khác từng mở trên máy, nên 4 repo `LuongCongThanh/*` không nằm trong phạm vi tin cậy của auto mode. Đã viết lại riêng cho fashion-store (2026-12-01).
