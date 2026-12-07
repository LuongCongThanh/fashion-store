---
name: ship-pr
description: Use only when the user explicitly asks to ship, publish, or open a pull request for the CMS.
---

# CMS ship adapter

Follow the workspace [ship flow](../../../../../docs/agents/flows/ship.md) without adding, removing, or reordering its steps. Use the root Git flow, PR template, and workspace pnpm/Nx commands; include the CMS-specific checks required by `apps/cms/AGENTS.md` and its contribution guide.

Invoking this skill is subject to the authorization and guardrails in the shared ship flow. It does not authorize merging or deleting branches.
