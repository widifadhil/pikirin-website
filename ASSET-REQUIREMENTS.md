# Asset requirements — Pikirin website v1.1

The v1.1 refinement is built only from official assets plus code-drawn SVG/CSS. No AI images and no stock art were added, and no placeholder pretends to be final art. This file lists:
- what the current assets can and cannot do, and
- the premium assets that would lift the site from "good CSS illustration" to "cinematic".

**Official brand assets are never replaced without owner approval.** Every asset below marked *Brand* (anything showing the mascot or logo) needs explicit sign-off before it ships. A generated image must not be presented as an episode frame or as real data.

## 1. Audit of current assets

| Asset | Size | Where used | Finding |
|---|---|---|---|
| `src/assets/brand/pikirin-logo.png` | 1254², RGB, navy disc baked in | Header, footer, favicons | Good resolution. No transparent or vector version, so it cannot sit on lighter surfaces and favicons are raster. **Missing: SVG logo.** |
| `src/assets/brand/pikirin-mascot.png` (new) | 1010×811, RGBA | Hero centre, Journey step 1 | Cut out of the official `Playful Cloud Question Bubble.png` (background removed only, artwork untouched). **Approved by the owner, 6 Dec 2026.** Enough for the hero at 2× on screens up to ~1440 px. It is **flat 2D**, the only flat object in an otherwise lit 3D scene. Main candidate for A01. |
| `src/assets/brand/pikirin-mark.png` | 150², RGBA | No longer used (replaced in hero) | **Too low-resolution** for anything above ~75 px. Kept in the repo, unused. |
| `src/assets/brand/pikirin-banner.png` | 2172×724, RGB | Social CTA | Rich official art (astronaut, T-rex fossil, rocket, DNA, pyramid). Text is baked in and there are no separate layers, so its objects **cannot be reused** in the hero or category scenes. Layered source files would unlock A03–A05. |
| `public/og-default.jpg` | 1200×630 | Social share card | Crop of the banner. Usable, but **cramped**: the wordmark sits close to the edges. See A13. |
| `src/assets/thumbnails/ep004–ep008` | 1080×1920 | Cards, posters, hero chip | Real designed covers, consistent. ep006–ep008 are 2–2.4 MB PNGs; Astro re-encodes them to WebP, so they are not shipped as-is. |
| `src/assets/thumbnails/ep001.jpg`, `ep003.jpg` | 1080×1920 | Cards | **Inconsistent**: frames taken from the final videos at t = 3 s, not designed covers, so they have no hook title like EP004+. See A12. |
| "Tidak Tidur 7 Hari" episode | none | Cards (branded fallback) | **Missing.** No local cover exists, so the site shows a branded "?" fallback. See A11. |
| Category environments | none (SVG/CSS) | Explore-by-Curiosity worlds | Code-drawn and readable, but **generic** next to the 3D episode art. See A07–A09. |
| Journey illustrations | none (inline SVG) | Pikirin Experience | Clean, consistent and lightweight. They are flat icons, so they work as-is; A10 is optional polish. |

## 2. Shared style for every generated asset

Put this block at the start of every prompt below so the set stays consistent:

> Stylized 3D illustration in the Pikirin visual identity: soft clay-like materials with subtle subsurface scattering, rounded friendly forms, cinematic lighting with a warm key light from upper right and a lilac rim light, gentle volumetric haze, deep-space atmosphere. Palette strictly: Curious Navy #141638, Void #0A0B1F, Wonder Yellow #FFBC00, Curiosity Lilac #D0B5FA, Spark Orange #FF8C00, Soft Cream #FFF9F0. Clean silhouettes, no text, no letters, no logos, no watermark, no UI, no people's faces unless specified.

Negative prompt, where the tool supports one: `text, typography, watermark, signature, logo, photoreal skin, horror, gore, cluttered background, low contrast, jpeg artifacts`.

Export every asset as PNG (lossless). Astro converts to WebP/AVIF at build time, so do not pre-compress.

## 3. Required assets

| ID | Section | Brand? | Dimensions | Aspect | Transparent |
|---|---|---|---|---|---|
| A01 | Hero centrepiece: 3D mascot | **Yes** | 2400 × 1930 | ~5:4 (matches current cut-out) | Yes |
| A02 | Hero back-plate: ringed planet | No | 2000 × 2000 | 1:1 | Yes |
| A03 | Hero prop: floating astronaut | No | 1200 × 1200 | 1:1 | Yes |
| A04 | Hero prop: dinosaur fossil skull | No | 1200 × 1200 | 1:1 | Yes |
| A05 | Hero/Curiosity prop: octopus | No | 1200 × 1200 | 1:1 | Yes |
| A06 | Hero prop: lab glassware set | No | 1200 × 1200 | 1:1 | Yes |
| A07 | Category world: Extreme What If | No | 2400 × 1200 | 2:1 | No |
| A08 | Category world: Cinematic Comparison | No | 2400 × 1200 | 2:1 | No |
| A09 | Category world: Science Curiosity | No | 2400 × 1200 | 2:1 | No |
| A10 | Journey icons (5, one set) | No (step 1 = mascot: **Yes**) | 640 × 640 each | 1:1 | Yes |
| A11 | Cover: "Tidak Tidur 7 Hari" | Episode | 1080 × 1920 | 9:16 | No |
| A12 | Designed covers for EP001 and EP003 | Episode | 1080 × 1920 | 9:16 | No |
| A13 | Social share image (OG) | **Yes** | 1200 × 630 | 1.91:1 | No |
| A14 | Vector logo (SVG) and transparent PNG | **Yes** | SVG + 1024² PNG | 1:1 | Yes |
| A15 | Mascot pose sheet (404, empty states, Journey) | **Yes** | 1600 × 1600 each | 1:1 | Yes |

### A01 — Hero mascot, 3D (Brand: owner approval required)
- **Where:** `src/components/Hero.astro`, replacing `pikirin-mascot.png` (same import, same aspect, so no layout change).
- **Why:** it is the focal point of "The Universe of Curiosity", and today it is the only flat object in a lit 3D scene.
- **Rule:** must stay faithful to the official design: cloud speech-bubble body, lilac outline, cream fill, oval eyes, open smile with a pink tongue, yellow "?" at upper right, yellow orbit ring around the body, four-point sparkle, three yellow "idea" rays at upper left. Proportions unchanged. Reference image: `D:\Projects\Youtube\Pikirin\Playful Cloud Question Bubble.png`.
- **Prompt:** *[shared style]* A faithful 3D render of the attached mascot reference: a puffy cream-white cloud shaped like a speech bubble with a small tail at lower right, a thick soft lilac (#D0B5FA) outline, two dark navy oval eyes, a happy open mouth with a pink tongue. A glossy Wonder Yellow (#FFBC00) question mark floats at its upper right, a thin yellow orbit ring wraps diagonally around the body like a planet ring, a yellow four-point sparkle at lower right, three short yellow rays at upper left. Three-quarter front view, slight upward camera, floating weightlessly. Warm key light from upper right, lilac rim light on the left edge, soft contact glow beneath. Isolated on a fully transparent background, centred, with 6% padding on every side.

### A02 — Ringed planet back-plate
- **Where:** Hero `.planet` (CSS gradient today). Swap for an `<Image>` with the same size and position.
- **Prompt:** *[shared style]* A large gas-giant planet seen at three-quarter angle, lilac and violet atmospheric bands (#D0B5FA → #5B45B0) with a few thin Wonder Yellow streaks, soft terminator shadow on the lower left fading into deep navy, bright warm highlight at upper left, faint atmospheric glow around the rim. Minimal surface detail, smooth and premium. Isolated, transparent background, planet fills 90% of the frame.

### A03 — Floating astronaut
- **Where:** Hero foreground (replace or join `.shard-a`), optionally the What If world.
- **Prompt:** *[shared style]* A small cute stylized astronaut in a rounded cream spacesuit with lilac panels and a Wonder Yellow visor reflection, floating upside-down at a playful angle, one arm reaching out, tether cord curling loosely. Visor reflective with no visible face. Soft cinematic rim light, slight motion-blur-free pose. Transparent background, subject centred.

### A04 — Dinosaur fossil skull
- **Where:** Hero mid-ground prop, or a future "history" category.
- **Prompt:** *[shared style]* A stylized T-rex fossil skull drifting in zero gravity, warm cream bone with subtle cracks, small floating rock fragments around it, lilac rim light, gentle Wonder Yellow glint on the teeth. Friendly rather than scary, rounded shapes. Transparent background.

### A05 — Octopus (ocean creature)
- **Where:** Science Curiosity world (pairs with the EP003 octopus episode). It must not imitate the EP003 frame.
- **Prompt:** *[shared style]* A friendly stylized octopus floating mid-water, warm coral-orange skin (#FF8C00 toned down toward cream), large curious eyes, tentacles curling gracefully outward, tiny bubbles rising. Soft caustic light patterns on its skin, lilac rim light. Transparent background, full body in frame.

### A06 — Lab glassware set
- **Where:** Hero satellite replacement (the flask) and the Journey "Validasi" step.
- **Prompt:** *[shared style]* A floating cluster of three glass lab vessels (Erlenmeyer flask, test tube, round-bottom flask) with glowing Spark Orange and Wonder Yellow liquid, small bubbles, soft refraction and cream glass highlights, lilac rim light. Transparent background.

### A07 — World: Extreme What If
- **Where:** `CategoryExplorer.astro` → `.env` of `what-if` (replaces the SVG; keep the dark left gradient overlay).
- **Composition:** the **left 40% must stay dark and quiet** (text sits there). The focal action sits right of centre. Covers float on top, so avoid a single hard focal object in the upper-right third.
- **Prompt:** *[shared style]* A dramatic cinematic environment of a planet's horizon seen from low orbit at dusk: a curved planet surface across the lower third with a glowing Spark Orange atmosphere rim, a huge shockwave ring expanding outward from an impact point near the horizon at right of centre, rocks and debris floating upward as if gravity has switched off, streaks of wind and glowing dust. Left 40% of the frame fades into deep navy (#0A0B1F) negative space. Wide 2:1 frame, no characters.

### A08 — World: Cinematic Comparison
- **Where:** `.env` of `comparison`.
- **Prompt:** *[shared style]* A cinematic "scale laboratory": an endless dark navy floor with glowing Wonder Yellow measuring lines receding in perspective, a row of luminous pillars rising in exponential heights from left to right, a giant analogue pressure gauge with its needle near maximum floating in the upper middle, faint speed-line light trails. Left 40% of the frame fades into deep navy negative space. Wide 2:1, no text, no numbers.

### A09 — World: Science Curiosity
- **Where:** `.env` of `curiosity`.
- **Prompt:** *[shared style]* A dreamy microscopic world seen through a giant circular lens: translucent lilac cells with glowing yellow nuclei, a softly glowing DNA double helix curving through the scene, tiny drifting particles, faint concentric signal waves. The lens edge forms a soft ring at right of centre. Left 40% of the frame fades into deep navy negative space. Wide 2:1.

### A10 — Journey icon set (optional polish)
- **Where:** `src/components/Journey.astro` (inline SVGs today, which already work).
- **Prompt (generate as one set for consistency):** *[shared style]* A set of five matching 3D clay icons on transparent backgrounds, same camera angle and lighting:
  1. the Pikirin mascot thinking (Brand, use the approved A01/A15 asset instead of generating);
  2. an open book with a magnifying glass;
  3. an Erlenmeyer flask with a yellow check-mark badge;
  4. an isometric glowing cube inside camera viewfinder corners;
  5. a phone showing a play button next to a yellow speech bubble.
  Each object centred with 12% padding.

### A11 — Cover for "Apa Jadinya Jika Kamu Tidak Tidur Selama 7 Hari?"
- **Not to be generated.** Use the real cover from the episode's production files or YouTube Studio, so the website matches the published video. Save it as `src/assets/thumbnails/ep002.jpg` (or `.png`) and add `thumbnail:` plus `thumbnailAlt:` to its Markdown file.

### A12 — Designed covers for EP001 and EP003
- **Not to be generated.** Export the designed covers in the same template as EP004–EP008 (hook title plus key frame). The current files are raw video frames.

### A13 — Social share image (Brand)
- 1200×630 with the official logo, the tagline and a calm version of the hero scene. Keep the logo at least 60 px from every edge (the current crop is tight). Compose from approved A01 or A02 art.

### A14 — Vector logo (Brand)
- Owner-supplied SVG of the official logo, plus a transparent PNG at 1024². This gives crisp header rendering, SVG favicons, and the logo on non-navy surfaces. Not to be redrawn by AI.

### A15 — Mascot pose sheet (Brand)
- Poses: *thinking* (hand on chin, like the logo), *surprised*, *explaining* (pointing), *sleepy* (for the 404 page), each 1600² on transparent. Must follow the official character rules listed in A01.

## 4. How to drop an asset in
1. Put the file in `src/assets/...` (not `public/`) so Astro generates responsive WebP.
2. Change only the import in the component named above. Layout boxes keep their aspect ratios, so nothing else moves.
3. Run `npm run build` and compare against `docs/screenshots/v1.1/`.
