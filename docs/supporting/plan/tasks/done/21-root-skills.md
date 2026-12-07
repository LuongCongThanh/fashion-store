---
status: done
pr: "#93"
blocked-by:
  - 20-remove-contract-version
---

# Install the skills once at the root

Một phần của [workspace#18](../todo/18-monorepo-cleanup.md) (bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md)). Người dùng duyệt việc tách và đặt `ready-for-agent` trong cuộc trò chuyện ngày 2026-12-07.

## Yêu cầu

Phạm vi:

- Skill dùng chung (danh sách cũ ở `shared/skills.txt`) cài một lần ở root cho mọi agent (`.claude/skills`, `.agents/skills`, `.github/skills`); xoá các bản trùng ở `apps/*`. Skill chỉ một app dùng ở lại app đó.
- Backend: `agents:sync`/`agents:check` (`sync-agent-configs.mjs`) kiểm đúng bố cục mới, kể cả checkout Windows không symlink.
- Storefront: `agent-run` lấy `apps/storefront` làm thư mục app thay vì git root và đọc `.claude/agent-guard.json` đúng chỗ; sửa luôn `codex.test.ts` đang hỏng trên macOS nếu cùng nguyên nhân.

Tiêu chí hoàn tất:

- [x] Mỗi skill dùng chung chỉ có một bản trong repo (theo từng agent).
- [x] `pnpm --filter backend agents:check` và `test:tooling` của Storefront qua trên Linux và Windows.

## Kế hoạch

1. Mười skill của `shared/skills.txt` cũ (mọi bản trong ba app giống hệt nhau) chuyển về `.agents/skills/`, `.claude/skills/`, `.github/skills/` ở root; xoá bản trong app; mục của chúng chuyển từ `skills-lock.json` của app sang `skills-lock.json` ở root. `scripts/skills.mjs` (`check`/`sync`, bản chép thường, không symlink) chạy trong job `script-tests` (Linux, Windows).
2. Copilot chỉ đọc `.github` ở root (tài liệu VS Code: skill ở `.github/skills/`; `chat.agentSkillsLocations` đã deprecated và chỉ cho Local session). Bỏ `.github/skills/` trong app; gộp ba `copilot-instructions.md` thành một bản ở root, chỉ tới skill riêng của app theo đường dẫn; instructions của Backend về `.github/instructions/backend-*.instructions.md` với `applyTo` có tiền tố `apps/backend/`.
3. Backend `agents:check`: flow tìm skill ở `.agents/skills/` của app hoặc của root; rule có `paths:` phải được một instruction ở root trỏ tới `apps/backend/.claude/rules/<rule>`.
4. Storefront `agent-run`: thư mục app lấy theo vị trí script (`apps/storefront`); gate `git cat-file` đọc `HEAD:./scripts/...` (đường dẫn tính từ thư mục app). `codex.test.ts` hỏng trên macOS vì `tmpdir()` là symlink `/var` → `/private/var`, khác nguyên nhân; sửa bằng `realpathSync` trong test.
5. Tài liệu agent của ba app và `AGENTS.md` ở root theo bố cục mới; `.prettierignore` của app bỏ các mục đã chuyển.

## Kết quả

- PR #93. Hai tiêu chí đạt: `node scripts/skills.mjs check` (CI Linux và Windows) xác nhận mỗi skill dùng chung chỉ có một bản cho mỗi agent; Backend `agents:check` qua, Storefront `test:tooling` 779/779.
- Tìm thêm: gate của `agent-run` đọc `HEAD:scripts/agent-run/checkout.ts` tính từ Git root, nên trong monorepo mọi task đều bị chặn; giờ đọc `HEAD:./scripts/...`. `codex.test.ts` hỏng trên macOS vì `tmpdir()` đi qua symlink, không liên quan.
- Agent ở editor chỉ tìm skill ở `.github/skills/` của root (`chat.agentSkillsLocations` đã deprecated), nên skill riêng của app tới nó qua đường dẫn trong `.github/copilot-instructions.md`.
