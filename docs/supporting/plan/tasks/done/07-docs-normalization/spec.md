---
status: done
pr: #72
blocked-by: []
---

# Chuẩn hoá tài liệu workspace và khuôn ADR chung

Cross-repo blocked by: —

Work Item `P0-DOC-WS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: rà soát tài liệu bốn repo ngày 07/12/2026. Ticket cùng đợt: be-demo#85, cms#11, storefront#79.

## Vấn đề

- ADR ở cả bốn repo không có trạng thái, ngày, hay dấu "chưa triển khai". Heading mỗi repo một kiểu. Agent đọc ADR chưa triển khai sẽ tưởng code đã có.
- ADR 0004 nói "nội dung và ngôn ngữ giữ như mỗi repo viết", trong khi ADR 0007 bắt lời văn tiếng Việt. ADR 0004 không ghi là đã bị thay một phần.
- `docs/testing/quality-gates.md:21` bảo chờ job `cross-repo` xanh mới merge. Nhưng `workspace.yml:39` bỏ qua `pull_request`, nên job này không chạy trên PR.
- `node scripts/check-docs.mjs` báo 4 link hỏng. Một số tài liệu trong `docs/testing/` và `docs/business-implementation/` vẫn trỏ tới đường dẫn cũ (`docs/storefront/…`, `docs/plan/…` của repo app).
- `docs/README.md` thiếu bảng hai nhóm, thiếu ADR 0006 và `research/retros/`.
- `rules.md` cấm path máy và dữ liệu cá nhân trong repo public. Nhưng `research/agent-skills-inventory.md` và retro 2026-11-09 có path máy, còn `research/architect-roadmap/02-…` là hồ sơ cá nhân. File chưa commit `docs/skills-tong-hop.md` trùng nội dung với inventory mà lại nói khác.
- `docs/` của workspace chưa dời sang `canonical/` + `supporting/`, và chưa có Ticket theo dõi.

## Cách làm

1. `shared/agents/docs-structure.md`, thêm mục "ADR":
   - Frontmatter `status` (`proposed | accepted | superseded | deprecated`), `date`, `implementation` (`done | partial | not-started`), `superseded-by` (danh sách, có thể rỗng), `supersedes` (danh sách, có thể rỗng).
   - Heading: `## Bối cảnh`, `## Quyết định`, `## Các phương án đã cân nhắc`, `## Hệ quả`. Khi `implementation` khác `done`, thêm `## Trạng thái triển khai` ghi phần nào chưa có và Ticket theo dõi.
   - ADR viết trước luật ngôn ngữ giữ nguyên lời văn, chỉ đổi heading và thêm frontmatter. Không viết lại quyết định cũ; muốn đổi quyết định thì viết ADR mới thay nó.
2. ADR 0001–0007 của workspace: thêm frontmatter và đổi heading theo khuôn. ADR 0004 thêm `superseded-by: [0007]` cho câu về ngôn ngữ, ghi chú ngay tại câu đó.
3. Sửa `quality-gates.md` cho đúng thời điểm `cross-repo` chạy (sau merge, hằng đêm, chạy tay). Thêm `pr-metadata.yml` vào danh sách workflow được sync.
4. Sửa 4 link hỏng và các đường dẫn cũ. Chạy lại `node scripts/audit.mjs` để sinh lại `plan.md`.
5. `docs/README.md`: thêm bảng hai nhóm và mục lục đủ; ghi ở "Khác biệt của repo này" rằng `docs/` chưa dời cây mới và trỏ tới workspace#08.
6. Làm sạch dữ liệu riêng: bỏ path máy khỏi inventory và retro, gộp `skills-tong-hop.md` vào `research/agent-skills-inventory.md`, bỏ hồ sơ cá nhân khỏi repo. Git history vẫn giữ bản cũ; ghi điều đó trong PR.
7. Viết workspace#08 (dời `docs/` sang cây mới), trạng thái `todo`.
8. Dịch các file gốc `AGENTS.md`, `GLOSSARY.md` và `e2e/README.md` sang tiếng Việt (thuật ngữ giữ tên tiếng Anh). Viết workspace#10 cho việc dịch `docs/business-implementation/`, làm sau workspace#08.

## Ngoài phạm vi

- Không dịch lời văn ADR 0001–0006.
- Không dịch retro và report có ngày (`research/retros/`, `business-implementation/reports/`): đó là bản ghi lịch sử, giữ như ADR cũ.
- Không thêm kiểm tra ADR vào `check-docs.mjs` (đó là PR `feat` riêng).
- Không tự chạy `scripts/sync.sh --pr`; người dùng chạy sau khi PR merge.

## Tiêu chí hoàn tất

- [x] `docs-structure.md` có mục ADR theo khuôn trên.
- [x] ADR 0001–0007 có frontmatter và heading đúng khuôn; lời văn không đổi ngoài ghi chú thay thế ở 0004.
- [x] `node scripts/check-docs.mjs` báo 0 link hỏng.
- [ ] `node scripts/audit.mjs --strict` qua. Chưa đạt: 6 Ticket mở có từ trước nằm ngoài kế hoạch (cms#10/01, storefront#70, 71, 75, 77, 78); Ticket này không thêm lỗi mới. Xử lý ở Ticket của từng repo.
- [x] `grep -rn "/Users/\|~/\.claude\|~/\.cursor" docs/` không còn kết quả.
- [x] workspace#08 có trong `docs/plan/README.md` và Phase 0.
- [x] `AGENTS.md`, `GLOSSARY.md`, `e2e/README.md` viết tiếng Việt; workspace#10 có trong `docs/plan/README.md` và Phase 0.
