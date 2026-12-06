# Tài liệu workspace

Bố cục theo [chuẩn thư mục tài liệu](../shared/agents/docs-structure.md) ([ADR 0004](adr/0004-one-docs-folder-standard.md), [ADR 0007](adr/0007-canonical-and-supporting-docs.md)). Workspace chưa dời sang `canonical/` và `supporting/`; bảng dưới ghi mỗi thư mục cũ thuộc nhóm nào.

## Hai nhóm

| Nhóm | Thư mục | Dùng thế nào |
|---|---|---|
| **Tài liệu chính thống** | [adr/](adr/), [testing/](testing/README.md), [business-implementation/rules.md](business-implementation/rules.md), cùng `GLOSSARY.md` và `shared/agents/` | Luật phải tuân theo |
| **Tài liệu bổ trợ** | [plan/](plan/README.md), [research/](research/), phần còn lại của [business-implementation/](business-implementation/README.md) | Chỉ tham khảo, không phải luật |

Khi tài liệu nói khác nhau: source và config đúng về hành vi hiện tại, ADR đúng về quyết định, tài liệu bổ trợ không bao giờ là căn cứ.

## Thư mục

| Thư mục | Giữ gì |
|---|---|
| [adr/](adr/) | Quyết định của workspace: 0001 polyrepo, 0002 version Contract tự động, 0003 E2E full-stack, 0004 chuẩn thư mục docs, 0005 một Git flow, 0006 Dependabot, 0007 tài liệu chính thống và bổ trợ, 0008 sáu loại tài liệu và Ticket một file |
| [testing/](testing/README.md) | Chiến lược kiểm thử chung cho ba app, journey full-stack, quality gate |
| [plan/](plan/README.md) | Ticket cho việc trong chính repo này: bộ `e2e/` và công cụ workspace |
| [business-implementation/](business-implementation/README.md) | Luật kế hoạch, Phase, roadmap phát hành và báo cáo liên repo |
| [research/](research/) | Tài liệu học (architect roadmap), [danh mục kỹ năng agent](research/agent-skills-inventory.md), [retro](research/retros/) |

## Khác biệt của repo này

- Repo điều phối không có `architecture/`, `conventions/` hay `business/`; các thư mục này nằm trong từng app. `plan/` chỉ giữ Ticket của repo này, không bao giờ giữ việc của app.
- `business-implementation/` là kế hoạch phát hành và báo cáo liên repo, chỉ workspace có.
- `docs/` vẫn dùng cây cũ (`adr/`, `plan/`, `testing/`, `research/`) tới khi [workspace#08](plan/tasks/todo/08-docs-canonical-supporting-move/spec.md) dời nó.
- `shared/` (ngoài `docs/`) giữ các file `scripts/sync.sh` chép sang mọi app, gồm cả chuẩn thư mục này.
