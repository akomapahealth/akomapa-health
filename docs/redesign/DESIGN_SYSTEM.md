# Design system

Source of truth: `src/app/globals.css` (Tailwind v4 `@theme`). There is no `tailwind.config.ts`. The old one was never loaded under v4 and has been removed.

## Color

**Layer 1, palette primitives** (theme-independent; legacy `bg-[#hex]` classes were codemodded onto these names, so retuning one value re-themes every page).

| Token | Value | Role |
|---|---|---|
| `paper` / `paper-2` | `#FCFAEF` / `#F4EFE0` | Canvas / alternate band |
| `ink` / `ink-muted` | `#2F3332` / `#5C625F` | Prose / secondary text (5.96:1 on paper) |
| `night` / `night-deep` / `night-raised` | `#1C1F1E` / `#121514` / `#202423` | Dark grounds |
| `mist` | `#E6E7E7` | Text on dark |
| `teal` | `#00758C` | Links and controls (4.9:1 on paper, AA). Deepened from `#0097b2` (3.3:1, failed AA) |
| `teal-bright` | `#0097B2` | Original brand teal, for large or decorative use only |
| `teal-deep` | `#0F4C5C` | Brand field: hero panel, impact band, solid buttons |
| `teal-light` / `teal-pale` | `#66C4DC` / `#8DD4E6` | Teal on dark |
| `gold` / `gold-light` | `#EEBA2B` / `#F5C94D` | The one highlighted action; nodes; dark-mode accent |
| `gold-deep` | `#8A6408` | Gold as text on paper (5.13:1). Was `#C9920F` (2.64:1, failed) |

**Layer 2, semantic roles** (flip in `.dark`): `canvas`, `surface`, `surface-alt`, `surface-inverse`, `fg`, `fg-muted`, `fg-inverse`, `brand`, `brand-strong`, `brand-on`, `accent-on`, `hairline`, `focus`. New components use these (`bg-canvas text-fg border-hairline`). The shadcn names (`background`, `primary`, `border`…) now map onto them. Previously they held space-separated RGB triples that Tailwind v4 emitted as invalid colors.

**Legacy aliases:** `floralwhite`, `lapis`, `skobeloff`, `amber`, `onyx*` resolve to the tokens above. Before, those classes produced nothing.

## Typography
- **Display and headings:** Bricolage Grotesque (OFL, self-hosted, opsz+wght variable, 77 KB). Weight 500, tracking −0.016em (h1 −0.026em), `text-wrap: balance`.
- **Body and UI:** Plus Jakarta Sans (existing).
- **Rare accent:** Source Serif 4 italic (`font-serif italic`), for pull lines, the Akan gloss and testimony only. Not preloaded.
- **Fluid steps:** `text-display` clamp(2.5→4.5rem), `text-headline` clamp(2→3.75rem), `text-title` clamp(1.5→2.25rem).
- **Numbers:** `tabular-nums` on metrics. Labels are sentence case (no wide-tracked caps).
- Licenses: `src/fonts/*/LICENSE*`.

## Shape, space, depth
- Radius: buttons are pills (`rounded-full`); media and cards use `--radius-card` (1.25rem).
- Structure comes from hairlines (`border-hairline`) rather than shadows. Shadows only on floating menus: offset with soft blur.
- Section rhythm: shared bands `py-20 md:py-28 lg:py-32`; container `.site-container` (max 90rem, fluid gutters).
- Focus: 2px `--focus` (gold) outline, 3px offset. Controls are at least 44px.

## Components (shared primitives)
`src/components/shared/EditorialPrimitives.tsx` and `PublicPagePrimitives.tsx` own band tones, headings, lead text, arrow links and buttons for ~114 files. Change the system there, not per page.
- Buttons: `solid` (deep teal), `amber` (gold, the one highlighted action), `outline`, `light`, `outline-light`.
- Bands: `cream`→canvas, `white`→surface-alt, `teal`→teal-deep, `onyx`→night-deep. Section-number markers are no longer rendered (prop kept for compatibility).

## Motion
Tokens in `globals.css`: easings `--ease-out-expo` (arrive), `--ease-ui` (hover/menus), `--ease-move` (travel); durations micro 160ms, ui 220ms, morph 450ms, enter 500ms; stagger 60ms; 16px entrance offset (mirrored in `src/lib/motion/tokens.ts`). Full table, rationale and reduced-motion behavior: `MOTION_AND_INTERACTION_RESEARCH.md`.

## Migration rules
1. No new hex literals in className; use a token.
2. Prefer semantic roles in new code; palette names are for brand-specific moments.
3. A visual change that repeats across pages belongs in a primitive.
