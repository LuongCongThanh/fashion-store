#!/usr/bin/env bash
# Prints NX_BASE=<ref>: what `nx affected` compares HEAD with in CI (workspace#17).
#   pull request    origin/<base branch>     (BASE_REF; nx takes the merge base itself)
#   push            the commit before the push (BEFORE), if this clone has it
#   otherwise       HEAD~1 (a new branch, a force push, a first push)
set -euo pipefail

if [[ -n "${BASE_REF:-}" ]]; then
  echo "NX_BASE=origin/$BASE_REF"
elif [[ -n "${BEFORE:-}" && ! "$BEFORE" =~ ^0+$ ]] && git cat-file -e "$BEFORE^{commit}" 2>/dev/null; then
  echo "NX_BASE=$BEFORE"
else
  echo "NX_BASE=HEAD~1"
fi
