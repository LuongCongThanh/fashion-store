---
name: feature
description: Use when implementing a Storefront feature, behavior change, or bug fix. Follow the shared workspace feature flow and Storefront-specific conventions.
---

# Storefront feature adapter

Follow the workspace [feature flow](../../../../../docs/agents/flows/feature.md) without adding, removing, or reordering its steps.

For Storefront-specific decisions, follow `apps/storefront/AGENTS.md`, `apps/storefront/CLAUDE.md`, its conventions and UI workflow. Preserve the App Router, generated API files, two-locale behavior, and the rule that HTTP calls go through `src/shared/api`. Run relevant Storefront pnpm scripts and Nx targets from the workspace root.
