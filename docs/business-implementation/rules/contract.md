# Cross-repository contract rule

The full flow is in [`shared/agents/workspace.md`](../../../shared/agents/workspace.md). This is the only copy of the rule in the plan.

1. The Backend merges and publishes the numbered Contract Version first.
2. CMS and Storefront then pin it, run `gen:api`, update consumers and tests, and merge only after CI passes.
3. A consumer never relies on an unpublished local OpenAPI file.
