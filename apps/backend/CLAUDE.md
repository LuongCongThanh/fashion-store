# Claude Code Instructions

Follow this app's [`AGENTS.md`](AGENTS.md) and workspace root [`AGENTS.md`](../../AGENTS.md) for repository conventions, task execution, code review, Git, and GitHub operations. For Claude-specific behavior, follow the [workspace Claude workflow](../../docs/agents/workflows/claude.md).

## Triage labels

Use `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix` as the canonical triage state labels. See [`docs/agents/triage-labels.md`](docs/agents/triage-labels.md).

## Agent configuration

Follow the [shared agent configuration synchronization policy](AGENTS.md#agent-configuration-synchronization). Run `pnpm run agents:watch` while editing mirrored skills or hooks; keep Claude settings in their native format. `/feature` and `/ship` are the shared project skills in `.claude/skills/`, not Claude-only commands.
