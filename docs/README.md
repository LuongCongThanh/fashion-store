# Tài liệu workspace

Bố cục theo [chuẩn thư mục tài liệu](agents/docs-structure.md) ([ADR 0007](canonical/adr/0007-canonical-and-supporting-docs.md), [ADR 0008](canonical/adr/0008-document-types-and-one-file-tickets.md)).

## Hai nhóm

| Nhóm                     | Thư mục                                      | Dùng thế nào                   |
| ------------------------ | -------------------------------------------- | ------------------------------ |
| **Tài liệu chính thống** | [canonical/](#canonical), cùng `GLOSSARY.md` | Luật phải tuân theo            |
| **Tài liệu bổ trợ**      | [supporting/](#supporting)                   | Chỉ tham khảo, không phải luật |

Khi tài liệu nói khác nhau: source và config đúng về hành vi hiện tại, ADR đúng về quyết định, tài liệu bổ trợ không bao giờ là căn cứ.

## canonical

| Thư mục                                 | Giữ gì                                                                                                                                                                                                                                                                                                     |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [adr/](canonical/adr/)                  | Quyết định của workspace: 0001 polyrepo (đã bị 0009 thay), 0002 version Contract tự động (đã bị 0009 thay), 0003 E2E full-stack, 0004 chuẩn thư mục docs, 0005 một Git flow, 0006 Dependabot, 0007 tài liệu chính thống và bổ trợ, 0008 sáu loại tài liệu và Ticket một file, 0009 monorepo với pnpm và Nx |
| [testing/](canonical/testing/README.md) | Chiến lược kiểm thử chung cho ba app, journey full-stack, quality gate, audit test                                                                                                                                                                                                                         |

## supporting

| Thư mục                                                                  | Giữ gì                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [plan/](supporting/plan/README.md)                                       | Ticket của workspace và ba app; Initiative điều phối quyết định                                                                                                                                                                                             |
| [business-implementation/](supporting/business-implementation/README.md) | Roadmap của sản phẩm, Phase, Feature, quyết định và `plan.md` do `scripts/audit.mjs` sinh                                                                                                                                                                   |
| [research/](supporting/research/)                                        | Nghiên cứu cho dự án ([danh mục kỹ năng agent](supporting/research/agent-skills-inventory.md), [kỹ năng từ SkillsMP](supporting/research/skillsmp-project-skills.md)); `learning/` giữ tài liệu học không gắn với dự án (architect roadmap, tổng quan Rust) |
| [reports/](supporting/reports/)                                          | Báo cáo có ngày, không sửa sau khi viết: retro các phiên agent, review kế hoạch 2026-12-01                                                                                                                                                                  |

## Khác biệt của repo này

- Workspace root không có `architecture/`, `conventions/` hay `business/`; các thư mục này nằm trong từng app. Ticket của workspace và app đều được quản lý từ `supporting/plan/`.
- `supporting/business-implementation/` giữ roadmap và kế hoạch release; [`rules.md`](supporting/business-implementation/rules.md) mô tả cách theo dõi Phase, Work Item, Ticket và Feature Done.
- `supporting/research/learning/` là tài liệu học cá nhân, tách khỏi nghiên cứu cho dự án.
- `docs/agents/` giữ quy trình chung; tài liệu riêng app nằm trong `apps/<app>/docs/`.
