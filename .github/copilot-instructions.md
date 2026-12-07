# GitHub Copilot Instructions

This is a monorepo of three applications (ADR 0009). Follow the root [`AGENTS.md`](../AGENTS.md), then the `AGENTS.md` of the application you work in; the application's rules win inside its folder:

- Backend: [`apps/backend/AGENTS.md`](../apps/backend/AGENTS.md). File-scoped conventions are in `.github/instructions/backend-*.instructions.md`.
- CMS: [`apps/cms/AGENTS.md`](../apps/cms/AGENTS.md) and [`apps/cms/CLAUDE.md`](../apps/cms/CLAUDE.md).
- Storefront: [`apps/storefront/AGENTS.md`](../apps/storefront/AGENTS.md).

Skills every application uses are in `.github/skills/`, copied from `.agents/skills/` by `node scripts/skills.mjs sync`; edit the `.agents/skills/` copy, never a mirror. A skill only one application uses lives in that application's `.agents/skills/<name>/SKILL.md`: read that file when the task calls for the skill.

Hooks are registered in `.claude/settings.json`, which Copilot in VS Code runs through its Claude-compatible hook events. Do not add `.github/hooks/*.json`: the hooks would run twice.
