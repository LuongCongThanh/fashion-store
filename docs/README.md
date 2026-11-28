# Workspace documentation

The layout follows the [documentation folder standard](../shared/agents/docs-structure.md) ([ADR 0004](adr/0004-one-docs-folder-standard.md)).

| Folder | Holds |
|---|---|
| [adr/](adr/) | Decisions that shape the workspace: polyrepo, contract versioning, full-stack E2E, this standard |
| [testing/](testing/README.md) | The testing strategy shared by the three applications |
| [research/](research/) | Learning material, such as the architect roadmaps |

## Khác biệt của repo này

- This is the coordination repository, so it has no `architecture/`, `conventions/`, `business/` or `plan/`. Those live in each application.
- `shared/` (outside `docs/`) holds the files that `scripts/sync.sh` copies into every application, this standard included.
