# Plan của workspace

> **Tài liệu bổ trợ**: chỉ tham khảo, không phải luật. Luật ở [tài liệu chính thống](../../README.md).

Chỉ chứa Ticket cho việc nằm trong chính repo này, cùng Initiative điều phối quyết định liên repo (bảng cuối trang): bộ E2E full-stack trong `e2e/` ([ADR 0003](../../canonical/adr/0003-full-stack-e2e-in-workspace.md)) và công cụ của workspace. Việc của từng ứng dụng nằm trong `docs/supporting/plan/` của ứng dụng đó. Kế hoạch release liên repo nằm ở [business-implementation](../business-implementation/README.md).

Quy ước theo [ADR 0008](../../canonical/adr/0008-document-types-and-one-file-tickets.md): mỗi Ticket là một file `tasks/{todo,done,wontfix}/NN-<slug>.md`, frontmatter `status`, `pr`, `blocked-by`; phụ thuộc sang repo khác ghi ở dòng `Cross-repo blocked by:`. Ticket hiện có vẫn là thư mục `NN-<slug>/spec.md` cho tới workspace#13.

| # | Ticket | Status |
|---|---|---|
| 01 | [Dựng bộ E2E full-stack và chạy J0](tasks/done/01-full-stack-e2e-suite/spec.md) | done |
| 02 | [Test cho `scripts/audit.mjs`, chạy cả trên Windows](tasks/done/02-audit-tests/spec.md) | done |
| 03 | [Tự mở PR sync khi `shared/` đổi, và một nguồn cho check bắt buộc](tasks/todo/03-shared-sync-automation/spec.md) | ready-for-agent |
| 04 | [Tài liệu agent dùng chung: Ticket, PR, job CI](tasks/done/04-shared-agent-docs/spec.md) | done |
| 05 | [`docs:check` cho workspace chạy được ở máy local](tasks/done/05-workspace-docs-check/spec.md) | done |
| 06 | [`scripts/doctor` kiểm môi trường máy dev](tasks/done/06-doctor/spec.md) | done |
| 07 | [Chuẩn hoá tài liệu workspace và khuôn ADR chung](tasks/done/07-docs-normalization/spec.md) | done |
| 08 | [Dời `docs/` của workspace sang `canonical/` và `supporting/`](tasks/done/08-docs-canonical-supporting-move/spec.md) | done |
| 09 | [`sync.sh` thêm skill dùng chung vào `.prettierignore` của mọi repo](tasks/done/09-prettierignore-shared-skills/spec.md) | done |
| 10 | [Dịch `docs/supporting/business-implementation/` sang tiếng Việt](tasks/todo/10-business-implementation-vietnamese/spec.md) | todo |
| 11 | [Viết lại luật tài liệu chung theo ADR 0008](tasks/done/11-docs-types-and-ticket-rules/spec.md) | done |
| 12 | [`audit.mjs` đọc Ticket một file, và script chuyển Ticket cùng archive](tasks/done/12-one-file-ticket-tooling/spec.md) | done |
| 13 | [Workspace chuyển sang Ticket một file và bỏ kiểu thư mục khỏi `audit.mjs`](tasks/todo/13-workspace-one-file-tickets/spec.md) | todo |
| 14 | [Workspace có nhánh `dev` trước khi thành monorepo](tasks/done/14-monorepo-dev-branch.md) | done |
| 15 | [Đưa lịch sử Backend, CMS và Storefront vào `apps/`](tasks/done/15-monorepo-import-apps.md) | done |
| 16 | [Một pnpm workspace và một lockfile cho cả ba app](tasks/done/16-monorepo-pnpm-workspace.md) | done |
| 17 | [Nx, package `api-contract` dùng chung và CI chỉ chạy phần bị ảnh hưởng](tasks/done/17-monorepo-nx-api-contract.md) | done |
| 18 | [Bỏ tooling polyrepo, viết lại quy trình cho một repo, archive repo cũ](tasks/todo/18-monorepo-cleanup.md) | ready-for-agent |
| 19 | [Tooling Git chung về root, bỏ sync](tasks/done/19-root-git-tooling.md) | done |
| 20 | [Bỏ tooling Contract Version và phần `.github` còn sót trong app](tasks/done/20-remove-contract-version.md) | done |
| 21 | [Cài skill một lần ở root](tasks/done/21-root-skills.md) | done |
| 22 | [Mọi công cụ đọc Ticket ở root theo `apps`](tasks/todo/22-root-tickets.md) | in-progress |
| 23 | [Viết lại quy trình agent cho một repo](tasks/todo/23-one-repo-flows.md) | ready-for-agent |
| 24 | [Chuyển mọi Ticket mở của ba app về root](tasks/todo/24-move-app-tickets.md) | todo |

## Thứ tự thực hiện

Cập nhật ngày 2026-12-02. Thứ tự giữa các repo và các đợt (wave): [kế hoạch thực hiện](../business-implementation/roadmap.md#execution-plan). Trạng thái chỉ ghi trong `spec.md` của từng Ticket.

1. **Đợt 1 (làm ngay, song song):**
   - [02 Test cho `scripts/audit.mjs`](tasks/done/02-audit-tests/spec.md) trước tiên: mọi số liệu của kế hoạch lấy từ script này.
   - [01 Bộ E2E full-stack](tasks/done/01-full-stack-e2e-suite/spec.md): không bị chặn; xong khi J0 chạy hằng đêm.
   - [03 Tự mở PR sync](tasks/todo/03-shared-sync-automation/spec.md), [04 Tài liệu agent dùng chung](tasks/done/04-shared-agent-docs/spec.md), [05 `docs:check` local](tasks/done/05-workspace-docs-check/spec.md), [06 `scripts/doctor`](tasks/done/06-doctor/spec.md): độc lập, xen vào khi rảnh.
2. **Quyết định Phase 0** ([map](initiatives/phase-0-decisions/map.md)): xử lý chỗ thiếu của Tier 1, module sở hữu bảng `users`, người phụ trách Release Gate. Mỗi phiên giải một ticket.
3. **Phase 1–2:** journey J0, rồi J1–J5 và J7 trong `e2e/` khi Storefront và CMS chạy trên API thật.

## Initiative

| Initiative | Status |
|---|---|
| [Phase 0 không còn việc phải quyết](initiatives/phase-0-decisions/map.md): map Wayfinder cho các quyết định Phase 0 cần, khác với Ticket thực thi | open |
| [Yêu cầu tư vấn May đo sẵn để làm](initiatives/consultation-request/map.md): map Wayfinder cho Yêu cầu tư vấn bản đầu (be-demo, CMS, Storefront ticket 70) | open |
