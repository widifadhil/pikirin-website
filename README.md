# Pikirin — official website

Static Astro site for **Pikirin**, an Indonesian science-entertainment brand, and the public information pages for its internal **Pikirin Publisher** app (needed for Google OAuth branding).

| | |
|---|---|
| Stack | Astro 7 · TypeScript · Tailwind CSS 4 · Content Collections · Lucide · self-hosted Fredoka + Plus Jakarta Sans |
| Output | Static HTML (`dist/`), GitHub Pages ready, no backend, no cookies, no analytics |
| Node | **24.22.2** (see `.node-version`; Astro 7 needs ≥ 22.23.4) |

## Run locally

The system Node on this PC is 22.11, which Astro 7 refuses. fnm already has 24.22.2 installed:

```powershell
fnm use 24.22.2
npm ci
npm run dev        # http://localhost:4321
npm run build      # astro check + static build to dist/
npm run preview    # serve dist/
npm run check:links
```

Test a GitHub Pages project path (e.g. `/pikirin-website/`) locally:

```powershell
$env:SITE_URL="https://example.github.io"; $env:BASE_PATH="/pikirin-website"; npm run build
node scripts/check-links.mjs dist /pikirin-website
```

## Pages
`/` · `/explore/` · `/episode/<slug>/` · `/about/` · `/publisher/` · `/privacy/` · `/terms/` · `/contact/` · `/404.html` · `/robots.txt` · `/sitemap-index.xml`

## Adding an episode
Add one Markdown file to `src/content/episodes/` (copy an existing one). No component changes needed.

- Frontmatter is validated by `src/content.config.ts`. The body is the "Penjelasan singkat" on the detail page.
- Put the cover in `src/assets/thumbnails/` and reference it relatively (`../../assets/thumbnails/ep009.png`). Astro converts it to responsive WebP.
- **Only `status: published` with a `youtubeVideoId` is rendered anywhere.** Use `scheduled` until the video is live (EP008 is scheduled for 8 Dec 2026 17:00 WIB: flip it to `published` after that).
- Only verified metadata: `duration` = seconds from the YouTube Data API, `publishedAt` = the real publish date, `sources` = links from the episode's `SOURCES.md` / `PUBLISHING.md`.

## Where things live
```
src/site.config.ts        brand facts: email, channel, socials (Instagram/TikTok hidden while null)
src/data/categories.ts    the four categories and their accent colours
src/content/episodes/     one .md per episode (verified metadata only)
src/components/           Hero, EpisodeCard, Poster, CategoryExplorer, YouTubeEmbed, ReviewNote…
src/pages/                routes
src/styles/global.css     design tokens (@theme) and shared components
scripts/check-links.mjs   internal link checker for dist/
docs/                     QA report and screenshots (v1.0, v1.0-before, v1.1)
```

Related docs: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) · [ASSET-REQUIREMENTS.md](ASSET-REQUIREMENTS.md) · [DEPLOYMENT.md](DEPLOYMENT.md) · [OAUTH-BRANDING.md](OAUTH-BRANDING.md) · [docs/QA-REPORT.md](docs/QA-REPORT.md)

## Data provenance
- Brand assets: copied from `D:\Projects\Youtube\Pikirin` (logo, mascot watermark, channel banner), unchanged. Favicons and the OG image are resized from them. `pikirin-mascot.png` is `Playful Cloud Question Bubble.png` with only its flat navy background removed (flood fill from the edges plus the gap inside the ring; the artwork pixels are untouched).
- Covers: EP004–EP008 from each episode's cover file; EP001 and EP003 are frames from the final videos (t = 3 s); the "Tidak Tidur 7 Hari" episode has no local source, so it shows a branded fallback poster.
- Video IDs, durations and upload dates: read from the channel via `pikirin-publisher` `list_channel_videos` on 6 Dec 2026 (read-only).
- No secrets, tokens, `.env`, SQLite files or Publisher source were copied into this project.
