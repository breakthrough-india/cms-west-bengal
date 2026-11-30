# West Bengal content

Public content repository for the shared Breakthrough CMS. The central portal edits articles, news and events here. The main cms repository builds the public website. This repository has no editor bundle, public Pages deployment, backend, member data or grant records.

The chapter starts disabled in the main registry. Creating this content template does not enable a user, a route or a publication workflow. National placement requires a main-site editor's approval of an exact revision; state-owned homepage flags confer no authority.

## GitHub editing fallback

During an approved rollback, use GitHub's file editor only in this repository. Edit the latest content commit; never replace it with an old checkpoint. Copy an archetype into content/COLLECTION/ITEM-ID/index.md, update its identity and UTC timestamps, and preserve the canonical JSON front matter followed by two newlines and Markdown. Leave draft=true until ready for state publication. Source assets must be safe relative bundle files. Existing records keep their stable IDs.

An operator must verify the editor's immutable GitHub identity, accepted invitation, write access to this repository, and denial of main/other-state writes before using this fallback. No credentials belong in content. Public publication remains frozen during rollback until the main approval pipeline is repaired; committing here does not bypass national review.

## Publication notification

The one content-path-filtered workflow is disabled by default. It uses a short-lived GitHub OIDC identity, not a main-repository PAT. Its receiver must validate the issuer, audience, immutable repository/owner IDs, main ref, event and source commit, enforce replay/rate limits, and dispatch only the reviewed main build. That receiver is a pending pilot integration; do not enable this workflow before its contract/security and end-to-end tests pass.

An operator later configures CMS_NOTIFY_URL to the reviewed receiver and CMS_NOTIFICATIONS_ENABLED=true. The main dispatch credential stays server-side. Never store MAIN_REPO_PAT or any main-site write credential in this repository. Workflows, webhook configuration, collaborator grants, OAuth registration and registry activation remain operator-controlled changes.
