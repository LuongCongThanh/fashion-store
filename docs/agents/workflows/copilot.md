# Quy trình GitHub Copilot

This is the Copilot-specific entrypoint. Follow [`../execution-workflow.md`](../execution-workflow.md) for shared repository behavior.

## Load the right context

1. Follow the workspace root's `.github/copilot-instructions.md` and this app's `AGENTS.md`.
2. Read the relevant task, acceptance criteria, business rules, architecture docs, ADRs, and conventions before changing behavior.
3. Use the root pnpm workspace and Nx targets; follow the affected app's scripts and configuration.

## Work in VS Code

- Use only tools and skills available in the active Copilot surface. Do not assume Claude slash commands or Claude-only skills are available; the shared hook behavior is the explicit compatibility exception below.
- Shared project skills are in root `.github/skills/`; app-only instructions and skills are reached through root `.github/copilot-instructions.md`.
- Copilot configuration lives in root `.github/`. Keep workflow files and instruction `applyTo` patterns rooted there; do not create app-level `.github/` trees.
- Project MCP configuration remains native in `.vscode/mcp.json`; keep it aligned with `.mcp.json` and each app's `.codex/config.toml` when changing shared servers.
- Follow the [repository review policy](../../../apps/backend/AGENTS.md#shared-ai-code-review) for code review and keep it read-only.
- When implementation is requested, complete it and verify it rather than stopping at a plan. Ask only for a consequential unresolved decision, blocker, or separately authorized operation.
- Before GitHub writes or Git operations that publish or rewrite history, verify the intended account and follow the [shared Git flow](../git-flow.md).
- The PR title/body workflows run in GitHub Actions; report their results only after CI returns them.

## Finish

Inspect the final diff for unrelated changes and unexpected deletions. Report what changed, the exact checks run, and anything blocked or incomplete.
