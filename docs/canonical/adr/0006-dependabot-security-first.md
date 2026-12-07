---
status: accepted
date: 2026-12-02
implementation: done
supersedes: []
superseded-by: []
---

# Dependabot: security updates at once, version updates once a month

## Bối cảnh

Dependabot opened pull requests in every application each week and again every time a repository edited its own `dependabot.yml`: on 2026-12-01 the Storefront alone had nine open, six of them major versions, because its copy had drifted and lacked the rule that keeps majors out. Reviewing that stream cost more than the freshness it bought.

## Quyết định

We keep Dependabot security updates on in every repository, so a published advisory still gets its pull request at once, and run version updates once a month with one grouped pull request per ecosystem for minor and patch updates. A major version is planned work with its own Ticket. The configuration lives once in `shared/git/github/dependabot.yml` and `scripts/sync.sh` copies it into each application; the Backend keeps `dependabot.be-demo.yml` beside it for its Docker image and compose file.

## Các phương án đã cân nhắc

- **Security updates only.** Rejected: minor and patch versions would pile up between Phases and turn each upgrade into a large, risky change.
- **Keep weekly version updates per repository and only add the missing major rule to the Storefront.** Rejected: three hand-edited copies had already drifted, and weekly runs kept the review load.

## Hệ quả

- Each application gets at most one version-update pull request per ecosystem per month (two in the CMS and Storefront, four in the Backend), plus security updates whenever an advisory appears.
- Editing `dependabot.yml` makes Dependabot run at once, so the first sync of this file opens that month's pull requests immediately.
- Open Dependabot pull requests for major versions are closed and their target versions recorded in a Ticket.
