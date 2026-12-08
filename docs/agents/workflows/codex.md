# Quy trình Codex

This is the Codex-specific entrypoint. Follow [`../execution-workflow.md`](../execution-workflow.md) for shared repository behavior.

## Load the right context

1. Read root `AGENTS.md` and the `AGENTS.md` for every affected app; follow any deeper scoped instructions.
2. Read the relevant task, acceptance criteria, business rules, architecture docs, ADRs, and conventions before changing behavior.
3. Use the root pnpm workspace and Nx targets; follow the affected app's scripts and configuration.

## Work with Codex capabilities

- Use only tools, skills, and subagents available in the active Codex environment. Check availability instead of assuming Claude slash commands or hooks can run.
- Shared project skills are in root `.agents/skills/`; app-only skills are under the owning app. Use only skills available in the active Codex environment.
- Each app keeps its native `.codex/` configuration. Review its hooks and settings before relying on them.
- When changing shared skill mirrors, use `node scripts/skills.mjs check` and `node scripts/skills.mjs sync` from the workspace root.
- For a code review, follow the [repository review policy](../../../apps/backend/AGENTS.md#shared-ai-code-review) and keep the review read-only.
- Continue through implementation and verification when implementation was requested. Stop only for a consequential unresolved decision, a blocker, or an operation that needs separate authorization.
- Treat GitHub writes, commits, pushes, rebases, merges, and PR creation as separate actions: perform them only when requested and follow the [shared Git flow](../git-flow.md).

## Finish

Inspect the final diff for unrelated changes and unexpected deletions. Report what changed, the exact checks run, and anything blocked or incomplete.
