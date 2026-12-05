# Workspace documentation

The layout follows the [documentation folder standard](../shared/agents/docs-structure.md) ([ADR 0004](adr/0004-one-docs-folder-standard.md), [ADR 0007](adr/0007-canonical-and-supporting-docs.md)).

| Folder | Holds |
|---|---|
| [adr/](adr/) | Decisions that shape the workspace: polyrepo, contract versioning, full-stack E2E, this standard, one Git flow, canonical and supporting docs |
| [testing/](testing/README.md) | The testing strategy shared by the three applications |
| [plan/](plan/README.md) | Tickets for work inside this repository: the `e2e/` suite and workspace tooling |
| [business-implementation/](business-implementation/README.md) | Cross-repository business implementation status, release roadmap and phase checklists |
| [research/](research/) | Learning material, such as the architect roadmaps; [danh mục kỹ năng agent](research/agent-skills-inventory.md) ghi lại tình trạng và cách sử dụng |

## Khác biệt của repo này

- This is the coordination repository, so it has no `architecture/`, `conventions/` or `business/`. Those live in each application. `plan/` holds only Tickets for work inside this repository (the `e2e/` suite and workspace tooling), never application work.
- `business-implementation/` is a workspace-only cross-repository report and release plan.
- `shared/` (outside `docs/`) holds the files that `scripts/sync.sh` copies into every application, this standard included.
