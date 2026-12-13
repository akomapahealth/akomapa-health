# Typography exploration

Status: **approved and implemented** (option 1, hero variant F). The italic ships with opsz pinned at 48 (60 KB, not preloaded) instead of the full-axis 129 KB file. No specimen route exists in the app. The specimen ran as a Playwright harness against the local dev server: it injected each candidate into the real routes and kept the content identical.

Sheets live in [`typography-exploration/`](typography-exploration/). Each one shows the seven options side by side on the same section.

## 1. Audit of the current system

| Role | Family | Loading | Notes |
|---|---|---|---|
| Headings | Bricolage Grotesque (variable, 200–800) | `next/font/local`, Latin subset, 75 KB, preloaded | Weight 500, line-height 1.12, tracking −0.016em (h1 −0.026em) |
| Body/UI | Plus Jakarta Sans (300–700) | `next/font/local`, Latin, 27 KB | |
| Accent | Source Serif 4 italic (variable) | `next/font/local`, 50 KB, `preload: false` | Pull quotes, subtitles |

Findings:

- **Three families ship**, one more than the brief allows.
- **h1 renders at 7 different sizes** (44–69.6px), because each page sets its own arbitrary `text-[clamp(...)]`. h2 ranges from 30 to 51px. These come from per-page overrides, not from the scale.
- **One pull quote uses Bricolage** where every other quote uses Source Serif italic.
- **Ghanaian characters:** the shipped Latin subsets lack ɛ ɔ Ɛ Ɔ ŋ Ŋ, macron vowels, ẽ ĩ ũ ỹ and ₵. No current content uses them. Once a name like *Ɔsɛe* or a cedi amount appears, the browser falls back to a system font mid-word (see the last rows of `akan-glyphs.webp`).
- All three faces load correctly. No CLS was measured: `adjustFontFallback` handles the metric override.

## 2. References (observed in browser unless marked)

| Site | Display | Body/UI | What carries over |
|---|---|---|---|
| functionhealth.com | Financier Display, weight 300, 80/72, italic words inside headlines | FT Base sans | A light serif display paired with a quiet sans, with italics as emphasis |
| seed.com | Single sans at 350, −0.025em | Same | Light weights read as premium, not weak |
| superhuman.com | Single variable sans, 440 display / 360 body, 64/61 | Same | Leading near 1.0 on display |
| mollie.com | Inter 400, 82/82, −2.4px | Inter (Adamina serif also loaded) | Tight display leading |
| elevenlabs.io | Waldenburg 300 | Inter | Light display weight beside photography |
| styles.referro.design | **Not reviewed.** DNS failed on every attempt (ERR_NAME_NOT_RESOLVED) | | |

The shared pattern: display type is light (300–440), leading sits at or below 1.0, and quiet type lets the photography lead. The current Bricolage at weight 500 and 1.12 leading is heavier and looser than every reference.

## 3. Options compared

All seven options were rendered on: home hero (1440/1024/834/390, light and dark), mission/vision, impact stats, research, a hub page, donate (light and dark), an article (desktop and mobile), team cards, and nav/buttons (inside the hero captures).

| # | Option | Families | Hero lines d/l/t/m | Assessment |
|---|---|---|---|---|
| 0 | Current: Bricolage + Plus Jakarta (+ Source Serif italic) | 3 | 2/2/2/2 | Competent, but the grotesque at 500 reads startup-generic and three families exceed the limit |
| 1 | **Newsreader + Instrument Sans** | 2 | 2/2/2/2 | Strongest. An optical-size serif gives the hero and stat numerals an editorial, institutional voice. Instrument Sans is clean and compact for nav and body. Newsreader italic replaces Source Serif, so the family count drops to two |
| 2 | Satoshi | 1 | 2/2/2/2 | Tidy and friendly, but indistinguishable from countless SaaS sites; the stats lose character |
| 3 | Instrument Serif + Manrope | 2 | 2/2/2/2 | Elegant at hero size. The condensed serif becomes spindly at h2/h3 and team-card sizes (`team.webp`), and it ships one weight with no optical sizes |
| 4 | Switzer | 1 | 2/2/2/2 | Neutral Swiss; reads corporate. Lacks ŋ Ŋ, ẽ ĩ ũ ỹ and ₵ |
| 5 | Bricolage Grotesque + DM Sans | 2 | 2/2/2/2 | The smallest change. Two families, but the display problem stays |
| 6 | General Sans | 1 | **3**/2/2/**3** | Wider set, so the hero wraps to three lines at 1440 and 390. Lacks ŋ Ŋ, ẽ ĩ ũ ỹ and ₵ |

Line counts were measured as rendered h1 height / line-height at the current hero sizes, not estimated.

## 4. Hero composition (Step 5)

Sheet: `hero-compositions.webp`, all in Newsreader + Instrument Sans.

The hero column is 559px wide at 1440. A serif needs about 1.15× the sans size to hold the same presence, and at that size a fixed `clamp()` breaks each sentence in two at 1440 and 1024, giving **4 lines** (variant A). That is the "wraps into four lines" problem.

| Variant | Approach | 1728 | 1440 | 1024 | 834 | 390 | 320 |
|---|---|---|---|---|---|---|---|
| A | Sentence per line, viewport `clamp()` | | 4 | 4 | 2 | 3 | |
| B | Natural wrap + `text-wrap: balance`, 12ch | | 4 | 4 | 4 | 4 | |
| C | A + italic *continues* | | 4 | 4 | 2 | 3 | |
| D | A + italic second sentence | | 3 | 3 | 2 | 3 | |
| E | **Container-fit:** `container-type: inline-size` on the hero column, h1 `clamp(2.4rem, 11.2cqi, 6rem)` | 2 | 2 | 2 | 2 | 2 | 4 |
| F | **E + italic *continues*** (11.8cqi) | 2 | 2 | 2 | 2 | 2 | 4 |

**Recommendation: F.** The size follows the column instead of the viewport, so each sentence holds one line from 1728 down to 390. At 320 it wraps to four lines with no horizontal overflow, so there is no hardcoded break to fail. It keeps the existing sentence spans (`HeroSlide.tsx` already renders one block span per sentence with an `aria-label`), so screen readers still hear one sentence. One italic word, *continues*, carries the brand's longitudinal-care idea; italics appear nowhere else in the hero.

## 5. Technical checks

**Licensing**

- Newsreader, Instrument Sans, Instrument Serif, Manrope, DM Sans and Bricolage are SIL OFL 1.1, which permits self-hosting and subsetting.
- Satoshi, Switzer and General Sans are on Fontshare under the ITF Free Font License. It appears to allow commercial self-hosting. [VERIFY] the current licence text before shipping any of the three.

**Payload** (production-style files: instanced, then subset to Latin plus Akan, macrons, ẽ ĩ ũ ỹ, ₵ and ŋ)

| File | Size | Axes |
|---|---|---|
| Newsreader display (300–600, opsz 16–72) | 115 KB | wght, opsz |
| Newsreader italic | 129 KB | wght, opsz (load only where used, `preload: false`) |
| Instrument Sans (400–700) | 34 KB | wght |
| Instrument Sans italic | 37 KB | wght (probably unneeded) |
| Current preloaded total | 102 KB | Bricolage 75 + Jakarta 27 |
| Option 1 preloaded total | 149 KB | Newsreader 115 + Instrument Sans 34 |

The +47 KB comes from Newsreader's optical-size axis. Fixing opsz at 72 would cut it to roughly a static display face. That trade is worth measuring if the LCP budget is tight; it was not measured here.

**Ghanaian coverage**

- No candidate covers ɛ ɔ Ɛ Ɔ, not even in the full upstream files.
- Fix: a 3–4 KB Noto Serif / Noto Sans subset declared under the **same family name** with `unicode-range: U+0186, U+0190, U+0254, U+025B`. Browsers download it only when a page contains those letters.
- Gotcha found during testing: each supplement face must copy the primary face's `font-weight`, `font-style` and `font-stretch` descriptors. A generic 100–900 supplement beside a 400–700 family was ignored by Chromium, and the text fell back to a system serif.
- `akan-glyphs.webp` compares output with and without the supplement.

**Still to verify at implementation** (not done here because production is unchanged):

- CLS with `next/font/local` + `adjustFontFallback`.
- 200% zoom.
- Reduced motion.
- GSAP SplitText safety. The hero h1 keeps its `aria-label`, so any future split animation must target the `aria-hidden` spans only.

## 6. Recommendation

**Status (2026-12-13): implemented, then reverted at the owner's request. Production is back on option 0, Bricolage Grotesque + Plus Jakarta Sans, with the Noto Sans Akan supplement kept.**

**Original recommendation, option 1: Newsreader (display, quotes, stat numerals) + Instrument Sans (nav, body, UI, labels), with the Akan supplement, and hero variant F.**

- It meets the two-family limit by retiring Source Serif: Newsreader italic covers quotes.
- Display weight drops to about 400, with leading around 1.02–1.05, in line with the references.
- One type scale replaces the seven per-page h1 sizes.

Once approved, the implementation will:

1. Add the files to `src/fonts/` and wire them through `next/font/local` under the existing CSS variables.
2. Retune the `@theme` font tokens and the `.prose` block.
3. Remove the per-page h1/h2 overrides.
4. Update `DESIGN.md`.
5. Rerun the unit, e2e and axe suites.

## Reproducing

The harness scripts lived in the session scratchpad (`specimen.mjs`, `hero.mjs`, `hero2.mjs`, `glyphs.mjs`, `sheets.py`), not in the repo. That was deliberate: a typography playground must not ship. To regenerate the sheets, rebuild the harness the same way: inject each candidate into the running dev server with `page.addStyleTag`, overriding `--font-bricolage`, `--font-plus-jakarta-sans` and `--font-source-serif`.
