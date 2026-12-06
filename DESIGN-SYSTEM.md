# Pikirin design system (web)

Concept (v1.1): **The Universe of Curiosity**, a deep-space navy stage with the official mascot at its centre, warm brand accents, and real episode covers as the content. It is built on the official Pikirin brand (PIKIRIN-STYLE palette, logo and mascot), not a redesign.

## Colour
Tokens live in `src/styles/global.css` (`@theme`), usable as Tailwind classes (`bg-navy`, `text-wonder`…).

| Token | Hex | Source | Use |
|---|---|---|---|
| `void` | `#0A0B1F` | web addition (darker than navy) | page background, depth |
| `navy` | `#141638` | Curious Navy | surfaces |
| `navy-2` | `#1D2050` | web addition | raised surfaces, code |
| `cream` | `#FFF9F0` | Soft Cream | text |
| `mist` | `#B9B6D3` | web addition | secondary text (AA on void/navy) |
| `wonder` | `#FFBC00` | Wonder Yellow | primary CTA, keywords, focus ring |
| `lilac` | `#D0B5FA` | Curiosity Lilac | eyebrows, Science Curiosity |
| `spark` | `#FF8C00` | Spark Orange | Extreme What If, review notes |

Rule carried over from PIKIRIN-STYLE: max two dominant accents per section.

Category atmospheres (`src/data/categories.ts`): **What If** = spark orange shock-waves · **Comparison** = wonder yellow log-scale bars · **Curiosity** = lilac particle spiral · **Experiments** = cream (no episodes yet, hidden from filters).

## Type
- **Fredoka 600/700** (display): headlines, numbers. Same face as the video hooks.
- **Plus Jakarta Sans Variable** (text): body, UI. Same face as the video subtitles.
- Self-hosted via Fontsource (no Google Fonts request). Hero H1 `clamp(2.75rem, 7.2vw, 5.6rem)`, section H2 `text-4xl → 5xl`.

## Components
| Component | Notes |
|---|---|
| `.btn-primary` / `.btn-ghost` | pill buttons, min 48 px tall (touch target); `.btn-lg` 56 px for hero CTAs |
| `Hero` | mascot (official art, background removed) inside a CSS-3D orbit: planet, gravity-well grid, 4 satellites (atom, droplet, flask, moon), foreground debris; "Baru tayang" chip with the newest real cover |
| `Journey` | five-station production journey (Curiosity → Research → Validation → Visualization → Explanation), inline SVG icons |
| `.cine` / `.cine-lift` | cinematic poster hover: slow push-in, light sweep, accent rim, 6 px lift (focus-within too; hover only on hover-capable devices) |
| `.section` / `.section-title` | one vertical rhythm (`clamp(5rem, 9vw, 8rem)`) and one H2 scale for every homepage section |
| `Poster` | 9:16 cover, responsive WebP; branded "?" fallback when no cover exists (never a fake frame) |
| `EpisodeCard` | whole card links to the detail page; separate "Tonton" link to YouTube; duration chip; `compact` drops the description (rails) |
| `CategoryExplorer` | three worlds, each with its own environment *and* cover composition (What If: weightless; Comparison: covers on a growing scale; Curiosity: under a lens); iris transition between worlds; ARIA tabs (Arrow/Home/End); all panels visible without JS |
| `YouTubeEmbed` | click-to-load facade, `youtube-nocookie.com`, no autoplay |
| `ReviewNote` | orange owner-review box; hidden when `PUBLIC_REVIEW_NOTES=false` (deploy) |
| `LegalLayout` | bilingual ID/EN legal pages with language jump links |

## Motion
Easing is ported from the Motion Format engine (`assets/mesin/core.html`): `E.out` → `cubic-bezier(.33,1,.68,1)`, `E.back` (c1 = 1.6) → `cubic-bezier(.34,1.6,.64,1)`, `E.io` → `cubic-bezier(.65,0,.35,1)`. The hero headline uses the engine's `wIn` word entrance (lift + vertical stretch, 70 ms stagger), transform-only so LCP is not delayed. The skill itself renders MP4, so it supplied timing and easing, not runtime code. No animation library is used.

| Where | What | Why |
|---|---|---|
| Hero | words lift in; gravity-well grid draws; planet and mascot pop (`E.back`); satellites ride a real 3D orbit (`preserve-3d`), passing in front of and behind the mascot; mascot floats; gravity ripples; ≤ 25 px pointer parallax over 4 depth layers | entrance to the universe; one focal point |
| Featured | cover push-in, light sweep, accent rim on hover/focus | cinematic affordance |
| Categories | iris-open into the new world, copy and covers follow with a stagger; per-world loops (shock rings + rising debris; needle sweep + speed lines; drifting cells) | each category feels like a place |
| Journey | path draws with scroll (`animation-timeline: view()`), or on reveal where unsupported; stations reveal in sequence | storytelling without scroll hijacking |
| Sections | reveal on scroll (IntersectionObserver, 24 px rise) | pacing |
| Pages | native cross-document View Transitions | continuity |

Safety: `prefers-reduced-motion: reduce` zeroes animation durations and delays. It also freezes the orbit in a readable pose (satellites spread out, not stacked), hides the ripples, draws the Journey path fully, and disables parallax and view transitions. Content is visible without JS. GPU cost stays at compositing level: no WebGL, no canvas, no CSS `filter` inside the 3D stage (it paints a visible tile in Chromium).

Keyframe names are global in Astro: give every new `@keyframes` a unique name.

## Layout
- Container: `min(100% − 2.5rem, 76rem)`.
- Breakpoints tested: 375, 390, 768, 1440, 1920.
- Section rhythm: `mt-28 md:mt-36` between homepage sections.
- Focus: 3 px Wonder Yellow outline, offset 3 px, on every interactive element.

## Assets
Premium renders that would replace code-drawn art are specified in [ASSET-REQUIREMENTS.md](ASSET-REQUIREMENTS.md).

## Owner-approved brand use
- `pikirin-mascot.png` (official mascot with only its navy background removed, artwork unchanged) was approved by the owner on 6 Dec 2026 for the hero and the Journey section.

## Temporary / owner decisions
- `void`, `navy-2` and `mist` are web-only additions to the brand palette.
- Hero headline uses the proposed tagline "Dunia Penuh Pertanyaan. Yuk, Pikirin!"; the official line "Hal kecil, pertanyaan besar." is kept in About, footer and banner.
