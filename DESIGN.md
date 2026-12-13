# Akomapa Health: DESIGN.md

The canonical visual reference for akomapa.org. Implementation lives in `src/app/globals.css` (Tailwind v4 `@theme`). Supporting detail: `docs/redesign/DESIGN_SYSTEM.md` (type, shape, components), `docs/redesign/MOTION_DECISIONS.md` and `MOTION_AND_INTERACTION_RESEARCH.md` (motion). Product context: `PRODUCT.md`.

**Feel:** warm, editorial, scientifically credible, accessible, human. Ivory is the dominant ground, deep teal anchors, gold punctuates, coastal aqua supports. No generic gradients, decorative glows or tinted drop shadows.

## Colour

### Brand palette (primitives)

| Token | Hex | Role | Never |
|---|---|---|---|
| `teal-deep` | `#0F4C5C` | Foundation: headings on light, anchor bands, solid buttons | |
| `teal` | `#00758C` | Working teal: links, controls, numerals on light | |
| `teal-bright` | `#0097B2` | Heritage logo teal: logos, decoration, large text on dark (5.0:1 on midnight) | Normal-size text on any light ground (3.3:1 on ivory, 3.0:1 on sand) |
| `gold` | `#EEBA2B` | Official accent: the one top-priority action per view, deliberate emphasis | White text on gold; gold as text on light grounds |
| `gold-light` | `#F5C94D` | Gold on dark grounds; gold hover; focus ring on dark | |
| `gold-deep` | `#8A6408` | Gold as text or marks on light grounds | |
| `teal-soft` | `#8DC1CF` | Coastal aqua (golden-ratio derived): supporting graphics, secondary labels on teal-deep, dark-mode links | Text on light grounds (1.9:1) |
| `teal-midnight` | `#061D23` | Darkest brand shade (golden-ratio derived): dark-mode canvas, footer, editorial night | |

### Supporting neutrals

| Token | Hex | Role |
|---|---|---|
| `ivory` | `#FAF9F4` | Dominant light canvas |
| `sand` | `#F0EEE7` | Alternate editorial sections |
| `aqua-mist` | `#E4F1F2` | Subtle teal-tinted surface. One use per page at most (homepage: evidence and partners) |
| white | `#FFFFFF` | Cards, forms, clean content surfaces (`surface`). The brief calls this "paper" |
| `slate-muted` | `#526669` | Secondary text on light grounds |
| `ink` | `#2F3332` | Body text |

**Naming note.** The utility `paper` predates this palette and is used ~1,000 times, mostly as the warm light colour (`text-paper` on teal, `bg-paper`). It is retuned to ivory, not white. White surfaces use `surface` or `white`. Other established names are also aliases onto the palette: `paper-2` = sand, `ink-muted` = slate-muted, `night-deep` and `teal-night` = teal-midnight, `teal-light` = teal-soft, `teal-wash` = aqua-mist. `night` (`#0B252C`) and `night-raised` (`#102F37`) are teal-tinted dark surfaces. Prefer the brand names in new code.

### Semantic roles (flip in `.dark`)

| Role | Light | Dark |
|---|---|---|
| `canvas` | ivory | teal-midnight |
| `surface` | white | `#0B252C` |
| `surface-alt` | sand | `#102F37` |
| `surface-tint` | aqua-mist | `#0C2C34` |
| `surface-inverse` | teal-deep | teal-midnight |
| `fg` / `fg-muted` | ink / slate-muted | `#E6E7E7` / `#A9BDC1` |
| `brand` / `brand-strong` | teal / teal-deep | teal-soft / `#B9D9E1` |
| `accent-on` (text on gold) | `#0B252C` (dark teal) | same |
| `hairline` | midnight 13% | aqua-mist 14% |
| `focus` | teal-deep | gold-light |
| `status-error` | `#B42318` | `#F4A39B` |
| `status-success` | `#1F7A4D` | `#7FD1A4` |
| `status-warning` | `#8A6408` | `#F5C94D` |
| `status-info` | `#00758C` | `#8DC1CF` |

### Component states

- **Solid button:** teal-deep with ivory text; hover teal (5.1:1 with ivory). Dark mode: teal-soft with midnight text; hover `#B9D9E1`.
- **Gold button** (`amber`): gold with dark-teal text (8.9:1); hover gold-light (10.2:1). Never white text.
- **Link:** `brand` with a from-font underline; hover `brand-strong`.
- **Focus:** 2px outline in `--focus`, 3px offset, on every interactive element. Light grounds use teal-deep (8 to 9.5:1 against ivory, sand, white and aqua-mist; gold was 1.6:1 and failed WCAG 1.4.11). Dark grounds get gold-light automatically: `--focus` is re-scoped on `.bg-teal-deep`, `.bg-teal`, `.bg-teal-midnight`, `.bg-night*`, `.bg-surface-inverse` and `[data-ground="dark"]`, so a control inside a dark band inherits it. Utilities use `ring-focus` / `outline-focus`, never a raw colour.
- **Disabled:** `surface-alt` ground, `fg-muted` text, `cursor-not-allowed`, no hover change. (WCAG exempts disabled text from contrast, but it stays readable.)
- **Error / warning / success / info:** text and icon in `status-*`; tinted ground at 8–12% of the same hue; never colour alone (pair it with an icon or text).

### Verified contrast (WCAG 2.2 AA)

| Pair | Ratio | Use |
|---|---|---|
| ink on ivory | 12.1 | body |
| slate-muted on ivory / sand / aqua-mist / white | 5.75 / 5.22 / 5.24 / 6.06 | secondary text |
| teal on ivory / sand / aqua-mist / white | 5.08 / 4.61 / 4.63 / 5.35 | links, controls |
| teal-deep on ivory | 9.02 | headings, focus ring |
| gold-deep on ivory / sand | 5.10 / 4.63 | gold as text |
| ivory on teal-deep / teal | 9.02 / 5.08 | text on anchor bands, buttons |
| teal-soft on teal-deep | 4.83 | secondary labels on teal |
| gold / gold-light on teal-deep | 5.29 / 6.04 | emphasis on teal |
| dark teal (`#0B252C`) on gold | 8.89 | gold buttons |
| ivory / teal-soft / gold-light on midnight | 16.5 / 8.83 / 11.05 | dark mode |
| `#A9BDC1` on `#102F37` | 7.24 | dark muted text on raised surfaces |
| gold-light ring on teal / teal-deep / midnight | 3.4 / 6.0 / 11.1 | focus on dark grounds (needs 3:1) |
| heritage teal-bright on ivory / sand | 3.28 / 2.98 | **fails for text**: decoration and logos only |

Automated check: axe-core `color-contrast` on 28 public routes in light and dark (56 page audits; every route family including hub details, a blog article, legal pages and Immersion) reports **0 violations** (2026-12-12, after the palette pass). Pages were scrolled through first so lazy and revealed content was included. Not covered: open dialogs and menus, hover states, and text over photography (axe cannot measure text on images).

### Composition rules

1. **Ivory dominates.** Most bands are `cream` (canvas) or `white` (`surface-alt`, sand) alternating.
2. **Teal-deep anchors:** heroes of interior pages, the homepage impact band and the closing call to action. At most one anchor band between hero and footer on a normal page, two on the homepage.
3. **Gold is punctuation:** the Donate pill, one primary action per view, and proof numerals on teal. Informational labels on teal use teal-soft, not gold.
4. **Coastal aqua supports:** pathway graphics, chart series, secondary labels on teal, and the one `aqua` band (`EditorialBand tone="aqua"`).
5. **Midnight closes:** the footer is always teal-midnight, in both themes (it carries the `dark` class so its dark tokens and `dark:` variants apply).
6. **Depth comes from hairlines, not shadows.** Floating menus may have a neutral midnight shadow at ≤14% opacity, never a coloured glow.
7. **Photography carries colour.** Do not add colour washes over field photography beyond scrims needed for legible text.

## Type, shape, motion

See `docs/redesign/DESIGN_SYSTEM.md`: Bricolage Grotesque display (500, optical sizes), Plus Jakarta Sans for body and UI, Source Serif 4 italic only for long-form pull quotes, a Noto Sans unicode-range supplement for ɛ ɔ Ɛ Ɔ. Headlines never italicise a single word or phrase for emphasis; pills for buttons, 1.25rem card radius. Motion tokens are `--ease-out-expo`, `--ease-ui` and `--ease-move`, durations from 160 to 500ms, with a 60ms stagger. There are no eyebrows/kickers or decorative section numbers.

## Screenshots

`docs/redesign/palette-screenshots/`: full homepage (light and dark), interior pages (light vs dark), community hubs, mobile homepage, the evidence/CTA/footer close, and focus rings on dark grounds.

## Field photography and reading rhythm

Use a full-screen clinic photograph with a floating masthead for the central promise, a wide field photograph for place,
and a narrow reading column for testimony. Treat a change of scale as a change of
subject. Keep faces clear of labels. At chapter breaks a short introduction may
stay beside the evidence while the list scrolls. Collapse to source order on phones.

Reserve the tonal relief for the closing mark. Its mask follows the approved PNG.
Navigation precedes it. Legal links follow it. See the [motion rules](docs/redesign/MOTION_SYSTEM.md)
and [implementation inventory](docs/redesign/PAGE_INVENTORY.md). Typography decision: [TYPOGRAPHY_EXPLORATION.md](docs/redesign/TYPOGRAPHY_EXPLORATION.md). Motion layer: [MOTION_SYSTEM.md](docs/redesign/MOTION_SYSTEM.md).
