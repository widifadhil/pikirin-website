# Google OAuth branding guide — Pikirin Publisher

This website gives Pikirin Publisher the public pages Google's consent-screen branding asks for. **Nothing in Google Cloud was changed and nothing was submitted.** Deploying the site does not guarantee approval.

## Values for Google Auth Platform → Branding
Fill these only after the site is live on its final HTTPS URL. `<SITE>` = `https://pikirin.net` (owner's choice, 6 Dec 2026; not bought yet).

| Field | Value |
|---|---|
| App name | `Pikirin Publisher` (keep identical everywhere) |
| User support email | `pikirin.media@gmail.com` |
| App logo | `public/brand/pikirin-logo-512.png` resized to 120×120 (official logo, unchanged) |
| Application home page | `<SITE>/publisher/` (describes the app and links Privacy + Terms). Now: `https://widifadhil.github.io/pikirin-website/publisher/` |
| Application privacy policy link | `<SITE>/privacy/`. Now: `https://widifadhil.github.io/pikirin-website/privacy/` |
| Application terms of service link | `<SITE>/terms/`. Now: `https://widifadhil.github.io/pikirin-website/terms/` |
| Authorized domains | Now: `widifadhil.github.io` (github.io is a public suffix, so this is the registrable domain). Ownership proof for verification needs a Search Console property at `https://widifadhil.github.io/`, i.e. a `widifadhil.github.io` user-site repo serving the verification file. Later: `pikirin.net`. |
| Developer contact | your email |

Scopes on the Data Access page must match the site exactly: `youtube.upload`, `youtube.readonly`. If the Publisher ever adds a scope, update `src/site.config.ts`, `/publisher/` and `/privacy/` first.

## What the site states (checked against `mcp/pikirin-publisher` v1.1.0 on 6 Dec 2026)
- Local stdio app; Desktop OAuth client with loopback + PKCE.
- API calls actually made: `channels.list(mine)`, `playlistItems.list` (own uploads), `videos.list` (status), `videos.insert` (upload).
- Token stored as plain JSON in `data/youtube-token.json` (mode 0600, **not encrypted at rest**).
- SQLite `data/publisher.sqlite`: accounts, approvals, attempts (incl. video SHA-256, title, video ID, errors), published videos, jobs, events.
- `logs/publisher.log` with key-based redaction of token/secret/password fields.
- Tool results (titles, IDs, statuses — never tokens) flow into the operator's Claude Code session; model training is off on that account (owner-maintained).
- API data older than 30 days is purged automatically; `revoke_access` revokes the grant and deletes all local data.

## Unresolved items (owner review before relying on the policy)
These appear as orange **OWNER REVIEW** boxes in local preview and are hidden in deployed builds.

| # | Item | Why it matters | Options |
|---|---|---|---|
| 1 | ~~30-day refresh/delete of API data~~ **Resolved 6 Dec 2026 (Publisher v1.1.0)** | III.E.4. | `purgeExpiredData` runs at startup, daily and per worker run (`DATA_RETENTION_DAYS`, max 30); also tool `purge_expired_data`. Keeps own upload ids/URLs/hashes for duplicate prevention. |
| 2 | ~~Programmatic token revocation~~ **Resolved 6 Dec 2026 (Publisher v1.1.0)** | III.D.2.c. | Tool `revoke_access {confirm:true}`: Google revoke, delete token, delete all YouTube rows + log. Deletes nothing if Google is unreachable. |
| 3 | ~~AI-assistant data flow~~ **Decided 6 Dec 2026 (owner)** | User Data Policy: no training of AI models on Google user data. | Owner keeps "Help improve Claude" **OFF** (claude.ai → Settings → Privacy); `/privacy/` §5 now states the data is not used for model training by Pikirin or the assistant's provider. **Re-check the setting before each deploy: the statement is only true while it is off.** |
| 4 | ~~Upload certification text~~ **Resolved 6 Dec 2026 (Publisher v1.1.0)** | API ToS §9.1. | `prepare_upload` plan carries `certification` ("By approving this upload, you certify…"); `publish_episode` requires approval of the plan including it. |
| 5 | ~~Developer identity~~ **Decided 6 Dec 2026 (owner)** | — | Brand only: "Pikirin … run by an individual developer in Indonesia" + support email. No real name, entity or address. Revisit only if Google asks. |
| 6 | ~~Liability / governing law~~ **Owner accepted risk 6 Dec 2026** | Internal single-operator app. | `/terms/` §10 adds "governed by the laws of the Republic of Indonesia". **Not reviewed by a lawyer**; never claim it was. |
| 7 | ~~Hosting privacy link~~ **Done 6 Dec 2026** | Owner chose GitHub Pages. | `/privacy/` §12 names GitHub Pages and links the GitHub Privacy Statement. |
| 8 | **Domain: `pikirin.net` chosen 6 Dec 2026, purchase deferred by owner** | Branding verification needs a domain you control. | Owner chose GitHub Pages + `pikirin.net`. RDAP check 6 Dec 2026: `pikirin.com` (since 2020), `pikirin.id` (since Jun 2026) and `pikirin.my.id` are **registered by someone**; `pikirin.net`, `pikirin.org`, `pikirin.co`, `pikirin.web.id` returned no record (likely free; confirm at a registrar). Then follow DEPLOYMENT.md §4–5. |

Items 1, 2 and 4 were fixed in Pikirin Publisher v1.1.0 (6 Dec 2026, 42/42 tests); 3, 5, 6 and 7 were decided by the owner the same day. Still open: 8 (buy a domain), then repo + deploy, both on the owner's explicit approval.

## Policies reviewed
- YouTube API Services Developer Policies (III.A privacy/terms requirements, III.D revocation, III.E.4 storage).
- YouTube API Services Terms of Service (§4, §9.1, §13 publicity).
- Google API Services User Data Policy (transparency, Limited Use section).
Read on 6 Dec 2026. The developer-policies page was long; sections outside those listed were not read verbatim.
