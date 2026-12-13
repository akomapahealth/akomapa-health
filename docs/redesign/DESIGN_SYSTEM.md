# Design system

Source of truth: `src/app/globals.css` (Tailwind v4 `@theme`). There is no `tailwind.config.ts`. The old one was never loaded under v4 and has been removed.

## Color
Canonical: **`/DESIGN.md` › Colour** (2026-12 palette: ivory, sand, aqua-mist, white surfaces, slate-muted; teal-deep, teal, heritage teal-bright, gold, teal-soft, teal-midnight; status pairs; state rules; verified contrast table). Two layers in `globals.css`: palette primitives (established names such as `paper`, `night`, `teal-light` are aliases retuned onto the palette) and semantic roles (`canvas`, `surface`, `surface-alt`, `surface-tint`, `surface-inverse`, `fg`, `fg-muted`, `brand`, `brand-strong`, `brand-on`, `accent-on`, `hairline`, `focus`, `status-*`) that flip in `.dark`. The shadcn names map onto the roles. Legacy aliases (`floralwhite`, `lapis`, `skobeloff`, `amber`, `onyx*`) still resolve.

## Typography
- **Display and headings:** Bricolage Grotesque (OFL, self-hosted, opsz+wght variable, 77 KB). Weight 500, tracking −0.016em (h1 −0.026em), `text-wrap: balance`.
- **Body and UI:** Plus Jakarta Sans (existing).
- **Rare accent:** Source Serif 4 italic (`font-serif italic`), for pull lines, the Akan gloss and testimony only. Not preloaded.
- **Fluid steps:** `text-display` clamp(2.5→4.5rem), `text-headline` clamp(2→3.75rem), `text-title` clamp(1.5→2.25rem).
- **Numbers:** `tabular-nums` on metrics. Labels are sentence case (no wide-tracked caps).
- Licenses: `src/fonts/*/LICENSE*`.

## Shape, space, depth
- Radius: buttons are pills (`rounded-full`); media and cards use `--radius-card` (1.25rem).
- Structure comes from hairlines (`border-hairline`) rather than shadows. Shadows only on floating menus and the checkout card: neutral midnight at no more than 14–28% opacity, never a coloured glow.
- Section rhythm: shared bands `py-20 md:py-28 lg:py-32`; container `.site-container` (max 90rem, fluid gutters).
- Focus: 2px `--focus` outline, 3px offset: teal-deep on light grounds and gold-light on dark grounds (scoped automatically). Use `ring-focus`/`outline-focus`. Controls are at least 44px.

## Components (shared primitives)
`src/components/shared/EditorialPrimitives.tsx` and `PublicPagePrimitives.tsx` own band tones, headings, lead text, arrow links and buttons for ~114 files. Change the system there, not per page.
- Buttons: `solid` (deep teal), `amber` (gold, the one highlighted action), `outline`, `light`, `outline-light`.
- Bands: `cream`→canvas (ivory), `white`→surface-alt (sand), `aqua`→surface-tint (aqua-mist, one per page at most), `teal`→teal-deep, `onyx`→teal-midnight. Section-number markers are no longer rendered (prop kept for compatibility).

## Motion
Tokens in `globals.css`: easings `--ease-out-expo` (arrive), `--ease-ui` (hover/menus), `--ease-move` (travel); durations micro 160ms, ui 220ms, morph 450ms, enter 500ms; stagger 60ms; 16px entrance offset (mirrored in `src/lib/motion/tokens.ts`). Full table, rationale and reduced-motion behavior: `MOTION_AND_INTERACTION_RESEARCH.md`.

## Migration rules
1. No new hex literals in className; use a token.
2. Prefer semantic roles in new code; palette names are for brand-specific moments.
3. A visual change that repeats across pages belongs in a primitive.
