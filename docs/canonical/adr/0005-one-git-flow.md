---
status: accepted
date: 2026-12-01
implementation: done
supersedes: [0001]
superseded-by: [0009]
---

# One Git flow for every repository, modelled on the Backend

## Bối cảnh

The Backend, CMS and Storefront each grew their own Git rules: different branch names (`feature/` against `feat/` and ticket numbers), commit header limits (100 against 72), AI-attribution checks (a commitlint plugin against a `grep`), pre-push hooks, PR templates and GitHub settings. Some of it was broken: the Backend's `main` and the CMS's `dev` were unprotected, the CMS's `main` required linear history although its release PR is a merge commit, and the Backend's pre-push hook refused to push a tag from `dev`. We had written that these files "differ on purpose"; in practice the differences only made every cross-repository change follow three sets of rules.

## Quyết định

We took the Backend's flow as the one flow and moved the CMS and Storefront onto it (`shared/agents/git-flow.md`). The files that enforce it (hooks, commitlint config, `git-policy.mjs`, PR template, PR title and body workflows) live once in `shared/git/` and `scripts/sync.sh` copies them into each repository; only lint, test and build commands, CI jobs and the runner stay per repository. We changed the Backend's flow in three places, for all three repositories: tags may be pushed from any branch, a release adds a `vX.Y.Z` tag on `main`, and GitHub settings match the protection the Backend's own CONTRIBUTING already asked for.

## Các phương án đã cân nhắc

- **Keep three flows, fix only the broken settings.** Rejected: every agent and person still had to know which repository uses which branch prefix, header limit and template, and the Storefront runner, contract-bump script and CMS guards each encoded their own copy.
- **A new flow designed from scratch** (for example `<type>/<NN>-<slug>` with every Conventional Commits type as a branch prefix). Rejected by the user in favour of the Backend's existing, documented flow; ticket numbers still fit inside the Backend's kebab-case slug.

## Hệ quả

- The Storefront runner names branches `feature/`, `chore/` or `docs/` from a Ticket's `kind` instead of `feat/` and `refactor/`.
- Frontend checks the old CMS and Storefront templates carried (locale, theme, permissions) become one line of the shared template's Verification section.
- A change to the flow is made in this repository and synced, never in one application alone.
- The PR title and body checks run as reusable workflows from this repository, so each application only holds a three-line caller; `scripts/sync.sh --check` in the daily `Workspace` workflow fails when a copy drifts, and the copies are listed in each repository's `.prettierignore` so formatting never changes them.
