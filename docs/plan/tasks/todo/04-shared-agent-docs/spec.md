---
status: ready-for-agent
pr:
blocked-by: []
---

# Tài liệu agent dùng chung: Ticket, PR, job CI

Cross-repo blocked by: —

Work Item `P0-FND-WS-AGENTDOCS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: retro [01/12/2026](../../../../research/retros/2026-12-01-plan-review-and-phase-0.md) mục 5, 8 và retro [các phiên trước](../../../../research/retros/2026-11-09-to-2026-12-01-earlier-sessions.md) mục 3.

## Vấn đề

- Mỗi repo ghi trạng thái Ticket một kiểu: Backend và workspace dùng YAML `status`; CMS dùng dòng `Status:` trong issue, có `superseded` và `resolved`; Storefront dùng frontmatter có `kind`, `approved`, `allow-test-changes`. Agent viết Ticket mất phần lớn ngân sách để học lại.
- `shared/agents/git-flow.md` không nói gì về PR draft hay PR chồng nhau: 14 PR từng được mở ở dạng draft, và chuỗi PR chồng nhau bị merge sai thứ tự tới mức người dùng phải dừng agent.
- Không có chỗ nào liệt kê job CI của từng repo: agent từng kết luận sai "CI Backend không chạy e2e".

## Cách làm

1. `shared/agents/tickets.md` (được `scripts/sync.sh` chép xuống 3 repo): một bảng theo repo gồm nơi ghi trạng thái, giá trị hợp lệ, ai được chuyển `todo` sang `ready-for-agent` (chỉ người dùng), và link tới tài liệu tracker của repo. Không chép lại quy ước chi tiết.
2. `shared/agents/git-flow.md`:
   - PR mở ở trạng thái ready for review; chỉ để draft khi người dùng yêu cầu.
   - PR chồng nhau merge từ PR có base là `dev` trước, rồi đổi base của PR kế tiếp sang `dev` và rebase, lần lượt tới hết chuỗi.
3. `docs/testing/quality-gates.md` của workspace: bảng job CI của từng repo (tên job, lệnh, có bắt buộc không), mỗi dòng trỏ tới file workflow.
4. `AGENTS.md` của workspace: một dòng pointer tới `shared/agents/tickets.md`.
5. Chạy `scripts/sync.sh` và mở PR sync cho 3 repo (hoặc để workflow của workspace#03 làm, nếu đã có).

## Tiêu chí hoàn tất

- [ ] `scripts/sync.sh --check` xanh sau khi 3 PR sync merge.
- [ ] Bảng job CI khớp với `.github/workflows/*.yml` hiện tại của 4 repo.
- [ ] Kiểm tra link tài liệu đạt.
