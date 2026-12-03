# Retro: agent sessions of 3 December 2026

Three sessions on the Storefront (`src/shared` reorganisation, the legacy transport merge, PRs #204–#208). Most of the lost time came from Git hooks and checks, not from the code.

## What went wrong

| Symptom | Cause | Fix |
|---|---|---|
| Every `git commit` failed with `Cannot find module ...\@commitlint\cli\cli.js`; each commit needed an `npm_config_script_shell=...` prefix | `npx` on this Windows machine starts the `.CMD` shim from the wrong folder | `commit-msg` runs `node node_modules/@commitlint/cli/cli.js` directly |
| CI's `pr-body` check failed on PR #207 (no `Code review:` line) although the same check runs locally | Nothing ran `git-policy.mjs pr` before `gh pr create` | PreToolUse hook `check-pr-command.mjs` blocks `gh pr create` / `gh pr edit` with a body that fails the check |
| The user had to ask for the docs to be updated after files moved | `docs:check` strips inline code, so `` `src/.../fetcher.ts` `` was never checked | Storefront `docs:check` reports maintained docs naming a missing `src/`, `scripts/`, `e2e/` or `.claude/` file, and runs on every commit |
| The user had to ask "have you opened the PR?" and "put it in the same PR" | "Push" was treated as done; small follow-ups opened new PRs | `git-flow.md` section 3 defines done as pushed with an open PR, and follow-ups go into the open PR |
| `git push` took about 107 s and failed three times on tooling tests | `pre-push` ran the whole Vitest suite | PR #207 limited `test` to `src`; `pre-push` now runs `test:push` when a repository has one (Storefront: tests related to changes since `origin/dev`) |

## Still open

- Repository hooks in `<app>/.claude/settings.json` (Storefront `agent-guard`, `block-dangerous-git`, `format-edited`; Backend `enforce-git-workflow`, `enforce-pr-template`) load only when the agent is started inside that repository. Sessions started at the workspace root run without them; only the workspace's own `.claude/settings.json` applies.
- `src/shared/api/backend-client.test.ts` (`REQUEST_TIMEOUT`) was suspected flaky in CI; it passed three local runs.
