# QA report — Pikirin website v1.0 (6 Dec 2026)

All results below were measured, not estimated. Node 24.22.2, Astro 7.4.14, Chrome (DevTools MCP) on Windows 11.

## Build
| Check | Result |
|---|---|
| `astro check` (TypeScript + Astro) | 0 errors, 0 warnings, 0 hints |
| `astro build` | 15 pages (home, explore, about, contact, publisher, privacy, terms, 404, robots.txt, 7 episodes) |
| `npm audit` | 0 vulnerabilities (Astro 5.18 had 1 critical + 3 high; that is why Astro 7 + Node 24 is required) |
| Images | covers 0.2–2.4 MB → responsive WebP 11–134 kB |
| Homepage HTML (CSS inlined) | 157 kB raw / 39 kB gzip |

## Links and base path
| Build | Result |
|---|---|
| Root (`/`) | 495 internal links, 0 broken (`scripts/check-links.mjs`) |
| GitHub Pages project path (`/pikirin-website/`) | 495 internal links, 0 broken; canonical, sitemap, robots and JSON-LD URLs carry the base; page renders with 0 broken images and self-hosted fonts loaded |
| Owner-review boxes | present in local build, absent when `PUBLIC_REVIEW_NOTES=false` |

## Lighthouse (production build, `astro preview`)
The DevTools Lighthouse tool reports Accessibility, Best Practices and SEO; Performance was measured separately with a trace.

| Page | Device | A11y | Best Practices | SEO |
|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 |
| `/explore/` | mobile | 100 | 100 | 100 |
| `/episode/berteriak-194-db/` | mobile | 100 | 100 | 100 |
| `/privacy/` | mobile | 100 | 100 | 100 |
| `/publisher/` | mobile | 100 | 100 | 100 |

First run of `/` mobile scored Best Practices 96 (header logo too low-res for 3× screens); fixed with 2× densities.

## Performance trace (`/`, 390×844 @3×, CPU 4× slowdown, Slow 4G, cold cache)
| Iteration | LCP | CLS | Change |
|---|---|---|---|
| 1 | 2,971 ms | 0.01 | — (LCP = hero paragraph fading in from opacity 0) |
| 2 | 2,432 ms | 0.00 | hero text animates transform only |
| 3 | **937 ms** | 0.02 | stylesheets inlined (removed 530 ms render-blocking CSS) |

TTFB in the trace (565 ms) is the throttling profile on localhost; GitHub Pages' CDN will differ. No field (CrUX) data exists yet.

## Responsive (no horizontal overflow)
Checked `scrollWidth == viewport` on 10 pages at 375, 390 and 768 px: all pass. Visual review at 375, 390, 1440 and 1920 px (screenshots in `docs/screenshots/v1.0/`). Fixed during QA: hero atom overlapping the headline on mobile, banner wordmark colliding with the CTA heading, decoration showing through ghost buttons at 1920 px, episode title pushed below the fold on mobile.

## Interaction and accessibility
- Mobile menu: opens, `aria-expanded` updates, Escape closes and returns focus to the toggle.
- Category tabs: ArrowRight/End move selection and focus; only the selected panel is shown; all panels visible without JS.
- Explore: category chip (2 results for Curiosity), search "oksigen" (1), no-match empty state with reset, `?kategori=` / `?q=` deep links.
- YouTube: no request to YouTube until the play button is pressed; then a `youtube-nocookie.com` iframe without autoplay.
- One `<h1>` per page, skip link, visible 3 px focus ring, `lang="en"` on English legal sections.

## Reduced motion (`prefers-reduced-motion: reduce`)
All animation durations and delays zeroed; reveal elements, hero covers and headline fully visible immediately; SVG orbiter hidden; parallax and view transitions off. (First pass found hero covers stuck at opacity 0 because delays still applied; fixed.)

## Privacy policy accuracy
Every data-handling statement on `/privacy/` and `/publisher/` was checked against `mcp/pikirin-publisher` v1.0.0 source (`adapter.ts`, `auth-cli.ts`, `database/db.ts`, `utils/log.ts`). Gaps between YouTube policy and the current implementation are listed in OAUTH-BRANDING.md, not claimed as compliant.

## Isolation
- Website project scanned for `client_secret`, tokens, `ya29.`, API keys, private keys, `.env`, `*.sqlite`: none found.
- Motion Format workspace: no file written by this project. The only files with new timestamps are Pikirin Publisher's own runtime state (`data/youtube-token.json` refreshed access token, `publisher.sqlite` WAL, `logs/publisher.log`), updated by the Publisher when its read-only `list_channel_videos` tool was called to fetch real video IDs.

## Not covered
- Real-device testing (iOS Safari, Android Chrome) — only Chromium emulation.
- Screen-reader walkthrough (NVDA/VoiceOver) — automated axe checks only.
- Live GitHub Pages deploy, HTTPS and custom domain — not deployed by design.

---

# QA addendum — v1.1 visual refinement (6 Dec 2026)

Same toolchain. Measured against the production build (`astro preview`).

| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 0 hints |
| `astro build` | 15 pages (routes unchanged) |
| `npm audit` | 0 vulnerabilities (no dependencies added) |
| Internal links, root | 493 checked, 0 problems |
| Internal links, `/pikirin-website/` base | 493 checked, 0 problems; canonical carries the base |
| Lighthouse `/` mobile + desktop | Accessibility 100 · Best Practices 100 · SEO 100 |
| Lighthouse `/explore/` mobile | Accessibility 100 · Best Practices 100 · SEO 100 |
| Mobile trace (390 px, Slow 4G, 4× CPU) | LCP 980 ms, CLS 0.02 (v1.0: 937 ms / 0.02) |
| Homepage HTML (CSS + SVG inlined) | 196 kB raw / 47.5 kB gzip (v1.0: 157 / 39 kB) |
| Horizontal overflow | `scrollWidth == viewport` at 375/390/768/1440/1920 on 10 pages. Only blurred ambient images inside `overflow-hidden` cards extend past the edge, and they are clipped. |
| Reduced motion | Hero CTAs/chip opacity 1, satellites frozen at 4 distinct positions (not stacked), 0 hidden reveal blocks, Journey path fully drawn |
| Keyboard | Category tabs: ArrowRight → Comparison selected + focused, End → Curiosity, Home → What If; panels toggle `hidden` correctly |
| Latest rail | Prev disabled at start; Next scrolls and disables at the real end (7 published episodes); native touch scroll + snap kept; buttons hidden without JS |
| Console errors | none |

Bugs found and fixed during v1.1 QA:
- `drop-shadow` filter on the mascot inside the `preserve-3d` stage painted a visible rectangle. Replaced with a separate halo element.
- Opacity animation on orbit satellites flattened the 3D chain, so satellites rendered edge-on. Moved the fade to the leaf SVG.
- `@keyframes rise` declared in two components (Astro does not scope keyframe names) left the hero CTAs at opacity 0. Renamed to `debris-rise`.
- A `nowrap` chip title widened the mobile hero grid column and cut off text. Fixed with `grid-cols-1` (`minmax(0,1fr)`).
- `pathLength` combined with `vector-effect` broke the Journey path dash. Removed `vector-effect`.
- Fallback poster text overflowed at small sizes. Now uses container-relative type and hides the note under 9rem.

Not covered: real iOS/Android devices, Safari's handling of `preserve-3d` intersections, manual screen-reader pass. Screenshots: `docs/screenshots/v1.0-before/` (homepage before) and `docs/screenshots/v1.1/` (after: home ×4 widths with fold crops, explore ×4, the three category worlds).
