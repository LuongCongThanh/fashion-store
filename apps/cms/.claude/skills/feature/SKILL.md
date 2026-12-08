---
name: feature
description: Use when implementing a CMS feature, behavior change, or bug fix. Follow the shared workspace feature flow and CMS-specific conventions.
---

# CMS feature adapter

Follow the workspace [feature flow](../../../../../docs/agents/flows/feature.md) without adding, removing, or reordering its steps.

For CMS-specific decisions, follow `apps/cms/AGENTS.md`, `apps/cms/CLAUDE.md`, the CMS conventions and architecture docs, and the Vue/Vite/UI patterns already in the app. Run the relevant CMS pnpm scripts and Nx targets from the workspace root.
