#!/usr/bin/env bash
# Prepare a machine for the Fashion Store monorepo. Safe to run again.
#   1. install pinned tools (mise)   2. create local env files that do not exist yet
#   3. install dependencies of each app in apps/
set -euo pipefail
cd "$(dirname "$0")/.."

command -v mise >/dev/null || { echo "mise is missing: https://mise.jdx.dev/getting-started.html" >&2; exit 1; }
mise install

copy_if_missing() { # <app dir> <example> <target>
  if [[ -f "$1/$2" && ! -f "$1/$3" ]]; then cp "$1/$2" "$1/$3"; echo "created $1/$3"; fi
}
copy_if_missing apps/backend .env.example .env
copy_if_missing apps/cms .env.example .env.local
copy_if_missing apps/storefront .env.example .env.local

(cd apps/backend && mise exec -- npm ci)
(cd apps/cms && mise exec -- npm ci)
(cd apps/storefront && mise exec -- pnpm install --frozen-lockfile)

cat <<'MSG'

Done. Next:
  - Create the Backend database once (see README, "PostgreSQL").
  - Run `mprocs` to start everything.
  - Coming from the old checkouts (be-demo/, cms/, fe-ecommerce-nike-style/)? Copy their .env files
    into apps/backend, apps/cms and apps/storefront.
MSG
