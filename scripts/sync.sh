#!/usr/bin/env bash
# Copy the shared files from this repository into the application repositories.
#
#   scripts/sync.sh                  all three repositories
#   scripts/sync.sh be-demo cms      only these
#   scripts/sync.sh --check          exit 1 if a repository's copy differs from shared/ (CI)
#   scripts/sync.sh --pr [repo...]   also push chore/shared-sync and open its Sync PR into dev
#
# --pr uses your own `gh` login. When a Sync PR is already open, the new commit goes on top of
# its branch (fix commits pushed there are kept); otherwise the branch starts from origin/dev.
# A repository with uncommitted changes is skipped; the script prints the command to rerun.
#
# For each repository it resets the branch chore/shared-sync to origin/dev,
# installs the skills in shared/skills.txt, copies every file in shared/agents/
# (workspace.md, docs-structure.md, git-flow.md) to docs/agents/, copies the Git
# tooling in shared/git/ (hooks, commitlint, policy, PR template, PR workflows, Dependabot
# config), lists the copies and the shared skill folders in .prettierignore, and commits. A file named <name>.<repository>.<extension> beside a shared file
# replaces it for that repository only.
# SKIP_SKILLS=1 skips the skill installation. SYNC_BRANCH=<name> commits on that branch
# instead and stops if it already exists, so a named branch is never overwritten.
# It does not push: open the PR yourself so it follows that repository's own PR template
# and checks.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BRANCH=chore/shared-sync
SWITCH=-C
if [[ -n "${SYNC_BRANCH:-}" ]]; then
  BRANCH="$SYNC_BRANCH"
  SWITCH=-c
fi
MESSAGE='chore(config): sync shared workspace guidance and skills'
# skills CLI used to install the shared skills; bump it deliberately, its defaults have changed before.
SKILLS_CLI_VERSION=1.10.1

OPEN_PR=0
repos=()
for arg in "$@"; do
  if [[ "$arg" == --pr ]]; then OPEN_PR=1; else repos+=("$arg"); fi
done
[[ ${#repos[@]} -gt 0 || "${1:-}" == --check ]] || repos=(be-demo cms fe-ecommerce-nike-style)

# Shared file -> path inside an application repository. --check compares exactly these.
SHARED_FILES=(
  "shared/agents/workspace.md:docs/agents/workspace.md"
  "shared/agents/docs-structure.md:docs/agents/docs-structure.md"
  "shared/agents/git-flow.md:docs/agents/git-flow.md"
  "shared/agents/ticket-flow.md:docs/agents/ticket-flow.md"
  "shared/git/git-policy.mjs:scripts/git-policy.mjs"
  "shared/git/git-policy.test.mjs:scripts/git-policy.test.mjs"
  "shared/git/check-pr-body.sh:scripts/check-pr-body.sh"
  "shared/git/check-pr-command.mjs:scripts/check-pr-command.mjs"
  "shared/git/commitlint.config.mjs:commitlint.config.mjs"
  "shared/git/husky/pre-commit:.husky/pre-commit"
  "shared/git/husky/commit-msg:.husky/commit-msg"
  "shared/git/husky/pre-push:.husky/pre-push"
  "shared/git/github/pull_request_template.md:.github/pull_request_template.md"
  "shared/git/github/workflows/pr-title.yml:.github/workflows/pr-title.yml"
  "shared/git/github/workflows/pr-body.yml:.github/workflows/pr-body.yml"
  ".github/workflows/pr-metadata.yml:.github/workflows/pr-metadata.yml"
  "shared/git/github/dependabot.yml:.github/dependabot.yml"
)

# A repository that needs its own version of a shared file keeps it beside the shared one,
# named <name>.<repository>.<extension>: shared/git/github/dependabot.be-demo.yml.
source_for() {
  local repo=$1 src=$2
  local own="${src%.*}.$repo.${src##*.}"
  if [[ -f "$ROOT/$own" ]]; then echo "$own"; else echo "$src"; fi
}

copy_shared_files() {
  local dir=$1 pair marker='# Synced from the fashion-store workspace by scripts/sync.sh: keep byte-identical.'
  for pair in "${SHARED_FILES[@]}"; do
    mkdir -p "$(dirname "$dir/${pair#*:}")"
    cp "$ROOT/$(source_for "$(basename "$dir")" "${pair%%:*}")" "$dir/${pair#*:}"
  done
  # The repository's Prettier would reformat the copies on commit and make them drift.
  # Paths added to SHARED_FILES later are appended too, under the existing marker.
  touch "$dir/.prettierignore"
  if ! grep -qxF "$marker" "$dir/.prettierignore"; then
    { echo; echo "$marker"; } >>"$dir/.prettierignore"
  fi
  for pair in "${SHARED_FILES[@]}"; do
    grep -qxF "${pair#*:}" "$dir/.prettierignore" || echo "${pair#*:}" >>"$dir/.prettierignore"
  done
}

# The shared skills are external: their skills-lock.json hash is of the upstream bytes, so the
# repository's Prettier must not touch them or their mirrors (Storefront ADR 0002).
ignore_shared_skills() {
  local dir=$1 line skill folder marker='# Skills from the fashion-store workspace (shared/skills.txt): keep identical to upstream.'
  touch "$dir/.prettierignore"
  if ! grep -qxF "$marker" "$dir/.prettierignore"; then
    { echo; echo "$marker"; } >>"$dir/.prettierignore"
  fi
  for line in "${skills[@]}"; do
    read -r _ skill <<<"$line"
    for folder in .agents/skills .claude/skills .github/skills; do
      grep -qxF "$folder/$skill/" "$dir/.prettierignore" || echo "$folder/$skill/" >>"$dir/.prettierignore"
    done
  done
}

# scripts/sync.sh --check [repo...]: exit 1 when a repository's copy differs from shared/.
if [[ "${1:-}" == --check ]]; then
  shift
  check_repos=("$@")
  [[ ${#check_repos[@]} -gt 0 ]] || check_repos=(be-demo cms fe-ecommerce-nike-style)
  drift=0
  for repo in "${check_repos[@]}"; do
    for pair in "${SHARED_FILES[@]}"; do
      src=$(source_for "$repo" "${pair%%:*}")
      if ! cmp -s "$ROOT/$src" "$ROOT/$repo/${pair#*:}"; then
        echo "drift: $repo/${pair#*:} differs from $src"
        drift=1
      fi
    done
  done
  [[ $drift == 0 ]] && echo "All shared files are in sync."
  exit $drift
fi

mapfile -t skills < <(grep -Ev '^\s*(#|$)' "$ROOT/shared/skills.txt")

for repo in "${repos[@]}"; do
  dir="$ROOT/$repo"
  echo "== $repo"
  [[ -d "$dir/.git" ]] || { echo "   not cloned, run scripts/bootstrap.sh" >&2; exit 1; }
  if [[ -n "$(git -C "$dir" status --porcelain)" ]]; then
    hint="bash scripts/sync.sh $repo"
    [[ $OPEN_PR == 1 ]] && hint="bash scripts/sync.sh --pr $repo"
    echo "   has uncommitted changes, skipped; commit or stash them, then run: $hint" >&2
    continue
  fi

  git -C "$dir" fetch --quiet origin dev
  open_pr=""
  if [[ $OPEN_PR == 1 ]]; then
    open_pr=$(cd "$dir" && gh pr list --head "$BRANCH" --base dev --state open --json number -q '.[0].number')
  fi
  if [[ -n "$open_pr" ]]; then
    git -C "$dir" fetch --quiet origin "$BRANCH"
    git -C "$dir" switch --quiet -C "$BRANCH" "origin/$BRANCH"
  else
    git -C "$dir" switch --quiet "$SWITCH" "$BRANCH" origin/dev
  fi

  if [[ "${SKIP_SKILLS:-0}" != 1 ]]; then
    for line in "${skills[@]}"; do
      read -r source skill <<<"$line"
      # Pinned, and --copy: the repositories commit real skill folders. A symlink in place of a
      # tracked folder also breaks the lint-staged backup (`git stash`) in the sync commit.
      (cd "$dir" && npx --yes "skills@$SKILLS_CLI_VERSION" add "$source" --skill "$skill" --agent claude-code codex --copy --yes >/dev/null)
      echo "   skill $skill"
    done
  fi

  # Copilot reads .github/skills. A repository with its own mirroring script (the
  # Backend's agents:sync, see its ADR 0014) keeps the mirror itself; otherwise copy.
  if [[ "${SKIP_SKILLS:-0}" == 1 ]]; then
    :
  elif grep -q '"agents:sync"' "$dir/package.json" 2>/dev/null; then
    (cd "$dir" && npm run --silent agents:sync -- --from .agents/skills >/dev/null)
  elif [[ -d "$dir/.github/skills" ]]; then
    for line in "${skills[@]}"; do
      read -r _ skill <<<"$line"
      rm -rf "$dir/.github/skills/$skill"
      cp -R "$dir/.agents/skills/$skill" "$dir/.github/skills/$skill"
    done
  fi


  # One Git flow for every repository (workspace ADR 0005).
  copy_shared_files "$dir"
  ignore_shared_skills "$dir"
  # The shared pre-commit hook runs this script, so the sync commit itself passes the hooks.
  (cd "$dir" && node -e "
    const fs = require('fs');
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    pkg.scripts ??= {};
    if (!pkg.scripts['git-policy:test']) {
      pkg.scripts['git-policy:test'] = 'node --test scripts/git-policy.test.mjs';
      fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
    }")

  git -C "$dir" add -A
  if git -C "$dir" diff --cached --quiet; then
    echo "   already in sync"
    git -C "$dir" switch --quiet -
    git -C "$dir" branch --quiet -D "$BRANCH"
  else
    git -C "$dir" commit --quiet -m "$MESSAGE"
    if [[ $OPEN_PR != 1 ]]; then
      echo "   committed on $BRANCH, push it and open a PR into dev"
    elif [[ -n "$open_pr" ]]; then
      git -C "$dir" push --quiet origin "$BRANCH"
      echo "   pushed onto Sync PR #$open_pr"
    else
      # The branch was rebuilt from origin/dev, so a leftover remote branch of a merged Sync PR is replaced.
      # Lease on the remote's actual tip: a clone may not track the branch, which makes a bare lease "stale".
      remote_tip=$(git -C "$dir" ls-remote --heads origin "$BRANCH" | cut -f1)
      git -C "$dir" push --quiet --force-with-lease="$BRANCH:$remote_tip" -u origin "$BRANCH"
      (cd "$dir" && gh pr create --base dev --head "$BRANCH" --title "$MESSAGE" --body-file "$ROOT/shared/git/sync-pr-body.md" | tail -1)
    fi
  fi
done
