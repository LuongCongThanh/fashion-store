---
status: ready-for-agent
pr:
blocked-by: []
---

# Test cho `scripts/audit.mjs`, chạy cả trên Windows

Cross-repo blocked by: —

Work Item `P0-FND-WS-AUDIT` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: [retro 01/12/2026](../../../../research/retros/2026-12-01-plan-review-and-phase-0.md) mục 4.

## Vấn đề

`scripts/audit.mjs` là nguồn số liệu của cả kế hoạch release nhưng không có test. Ngày 01/12/2026 nó chạy sai trên Windows: `resolveBlocker()` và `locate()` so khớp đường dẫn theo `/`, nên mọi blocker hiện `(?)` và be-demo#30, #53, storefront#33 bị đánh dấu sai là bị chặn. Lỗi chỉ được phát hiện vì một người đọc report.

## Cách làm

- Tách phần đọc Ticket, giải blocker và tính trạng thái thành hàm export được; `main` chỉ đọc đĩa và ghi report. Không đổi định dạng report.
- `scripts/audit.test.mjs` (`node --test`) dựng một cây repo giả trong thư mục tạm:
  - Ticket YAML `status:` và dòng `Status:`.
  - Blocker cùng repo (`28-cod-checkout`, `06`) và chéo repo (`be-demo#30`, `cms#06/08`, `openapi-v0.7.1`).
  - Ticket chuyển giữa `todo/` và `done/` (link cũ phải báo "đã cũ", không báo thiếu).
  - Đường dẫn có `\` (mô phỏng Windows).
  - Work Item `CONTRACT`, journey `J0`, `NEW`.
- Workflow `Workspace`: chạy `node --test scripts/` trên `ubuntu-latest` và `windows-latest`.

## Tiêu chí hoàn tất

- [ ] Mỗi nhánh trên có ít nhất một case; đảo ngược bản sửa đường dẫn Windows ngày 01/12 làm ít nhất một case fail.
- [ ] Report sinh trước và sau khi tách hàm giống hệt nhau (`node scripts/audit.mjs --stdout`).
- [ ] Workflow chạy test trên cả hai nền tảng và xanh.
