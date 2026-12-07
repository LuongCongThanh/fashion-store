---
status: ready-for-agent
pr:
blocked-by:
  - 23-one-repo-flows
---

# Remove the polyrepo tooling, rewrite the flows for one repo and archive the old repos

Cross-repo blocked by: —

Bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md). Work Item `P0-MONO-CLEANUP` trong [Phase 0](../../../business-implementation/phases/phase-0.md).

Tách thành [workspace#19](../done/19-root-git-tooling.md) → [#20](../done/20-remove-contract-version.md) → [#21](../done/21-root-skills.md) → [#22](../done/22-root-tickets.md) → [#24](../done/24-move-app-tickets.md) → [#23](23-one-repo-flows.md), mỗi Ticket một PR (người dùng duyệt ngày 2026-12-07). Ticket này đóng cùng PR của #23; archive ba repo cũ vẫn là việc của người.

## Yêu cầu

Phạm vi:

- Xoá `shared/`, `scripts/sync.sh`, `mani.yaml`, `contract-bump.yml`, workflow phát hành `openapi-v*` và các tag `openapi-v*` (workspace#15 mang chúng vào để `audit.mjs` còn đọc được), cùng `apps/*/.github/` còn sót.
- Tooling agent của từng app chạy được trong monorepo: `agent-run` của Storefront đang lấy root git làm thư mục app và đọc `.claude/agent-guard.json` ở root.
- Viết lại cho một repo: `AGENTS.md`, `docs/agents/` (từ `shared/agents/`: `workspace.md`, `git-flow.md`, `ticket-flow.md`, `docs-structure.md`), `docs/agents/` của từng app (link lên root), mục Feature Done và các mục nói Contract Version trong `business-implementation/`.
- Ticket: Ticket mới ở `docs/supporting/plan/tasks/` ở root với trường `apps`; Ticket chưa `done` của ba app chuyển về root với số mới và dòng `Trước đây: <repo>#NN`; một bộ trạng thái, bỏ ngoại lệ Storefront; `audit.mjs` đọc theo bố cục mới.
- Skills cài một lần ở root. Dependabot dùng một file ở root (một entry npm cho `/`, một entry github-actions), gộp `dependabot.be-demo.yml` vào.
- Chuyển [workspace#03](../wontfix/03-shared-sync-automation/spec.md) sang `wontfix` vì ADR 0009 đã bỏ việc sync (xong ở workspace#24).
- Xếp workspace#104–108 (3D atelier của Storefront, trước là storefront#70, 71, 75, 77, 78) vào một Phase hoặc chuyển sang `wontfix`: chúng nằm ngoài kế hoạch từ trước workspace#24 nên `audit.mjs --strict` còn đỏ; người dùng quyết ngoài #24 (2026-12-08).
- Đặt ADR 0009 `implementation: done`, thêm ghi chú vào các câu bị thay trong ADR 0005 và 0008.
- Archive be-demo, fashion-store-cms, fe-ecommerce-nike-style (**chỉ người** làm), và thêm dòng trỏ tới monorepo vào README của mỗi repo trước khi archive.

Tiêu chí hoàn tất:

- [ ] `rg -l "sync.sh|Contract Version|Sync PR|Cross-repo blocked" --glob '!docs/canonical/adr/**'` không trả về file nào, trừ báo cáo có ngày.
- [ ] `node scripts/check-docs.mjs`, `node --test scripts/*.test.mjs` và `node scripts/audit.mjs --strict` qua.
- [ ] Ba repo cũ ở trạng thái archived.
