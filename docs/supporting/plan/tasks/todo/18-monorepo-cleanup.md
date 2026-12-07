---
status: ready-for-agent
pr:
blocked-by:
  - 23-one-repo-flows
---

# Remove polyrepo tooling and rewrite the flows for one repo

Bước 4 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md). Work Item `P0-MONO-CLEANUP` trong [Phase 0](../../../business-implementation/phases/phase-0.md).

Tách thành [workspace#19](../done/19-root-git-tooling.md) → [#20](../done/20-remove-contract-version.md) → [#21](../done/21-root-skills.md) → [#22](../done/22-root-tickets.md) → [#24](../done/24-move-app-tickets.md) → [#23](23-one-repo-flows.md), mỗi Ticket một PR (người dùng duyệt ngày 2026-12-07). Ticket này đóng cùng PR của #23; archive ba repo cũ vẫn là việc của người.

## Yêu cầu

Phạm vi:

- Xoá tooling đồng bộ đa repo, manifest Polyrepo và cơ chế phát hành contract theo tag; gộp cấu hình GitHub còn sót của app vào root.
- Tooling agent của từng app chạy được trong monorepo: `agent-run` của Storefront đang lấy root git làm thư mục app và đọc `.claude/agent-guard.json` ở root.
- Viết lại hướng dẫn workspace và quy trình chung trong `docs/agents/`; hướng dẫn riêng app link lên root; cập nhật quy tắc hoàn tất Feature và luồng tích hợp API trong kế hoạch release.
- Ticket: Ticket mới ở `docs/supporting/plan/tasks/` ở root với trường `apps`; Ticket chưa `done` của ba app chuyển về root với số mới và dòng `Trước đây: <repo>#NN`; một bộ trạng thái, bỏ ngoại lệ Storefront; `audit.mjs` đọc theo bố cục mới.
- Skills cài một lần ở root. Dependabot dùng một file ở root (một entry npm cho `/`, một entry github-actions), gộp `dependabot.be-demo.yml` vào.
- Chuyển [workspace#03](../wontfix/03-shared-sync-automation/spec.md) sang `wontfix` vì ADR 0009 đã bỏ việc sync (xong ở workspace#24).
- Xếp workspace#104–108 (3D atelier của Storefront, trước là storefront#70, 71, 75, 77, 78) vào một Phase hoặc chuyển sang `wontfix`: chúng nằm ngoài kế hoạch từ trước workspace#24 nên `audit.mjs --strict` còn đỏ; người dùng quyết ngoài #24 (2026-12-08).
- Đặt ADR 0009 `implementation: done`, thêm ghi chú vào các câu bị thay trong ADR 0005 và 0008.
- Archive các repository cũ là việc chỉ người có quyền thực hiện; việc đó được loại khỏi phạm vi theo quyết định của người dùng ngày 2026-12-08.

Tiêu chí hoàn tất:

- [ ] Tài liệu đang dùng, quy trình agent và Ticket còn mở phản ánh monorepo; báo cáo có ngày, ADR lịch sử, Ticket đã xong và archive của từng app được giữ nguyên.
- [ ] `node scripts/check-docs.mjs`, `node --test scripts/*.test.mjs` và `node scripts/audit.mjs --strict` qua.
- Archive ba repo cũ không thuộc phạm vi Ticket này; ADR 0009 giữ `implementation: partial` cho tới khi người có quyền xử lý việc đó.
