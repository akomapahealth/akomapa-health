# Implementation report (pass 1, 2026-12-12)

Branch `site/akomapa-2.0`. No deploys, pushes or merges.

## What changed
1. **Token system** (`src/app/globals.css`). Named palette plus semantic light/dark roles. A codemod moved 3,985 hardcoded hex classes in 204 files onto tokens. The brand teal was deepened to pass WCAG AA, gold-deep text fixed, shadcn variables repaired, legacy v3 color names aliased, and the dead `tailwind.config.ts` removed.
2. **Typography.** Bricolage Grotesque display replaces Chillax; Source Serif 4 italic is a rare accent; heading weights lightened site-wide (197 swaps in 112 files); fluid display scale.
3. **Shared primitives.** Bands, eyebrows, headings, lead text, arrow links, buttons, surface cards and media frames restyled once, reaching ~114 files. Section-number markers removed, 26 gold stubs removed, 128 caps labels moved to sentence case.
4. **Motion and accessibility fix.** Scroll reveals were invisible under reduced motion and without JS. Now fixed with CSS plus a noscript fallback.
5. **Shell.** Header: quieter nav, gold Donate pill, 44px theme toggle, focus-visible and aria-expanded on the menu button. Mobile drawer: same treatment. Footer: column numbers removed.
6. **Homepage slice.** Split editorial hero with the care-pathway motif, editorial Why sequence, deep-teal impact band, readable values caption, vision nodes.
7. **Fixes found along the way.** Double header on nested 404s; empty placeholder box on the 404 page; illegible photo wash on `/roadmap`; a focusable button inside `aria-hidden` (old hero scroll cue).

8. **Motion pass 2** (after live research): tightened tokens, care-pathway draw-in, blog card → article image morph via React `<ViewTransition>`.

## Verification
- Lint, typecheck, vitest 614/614, `next build`: pass.
- Playwright Chromium full suite against the production build: 37 failures on first run, all traced to specs that pinned the previous look (section markers, old band colors, card layout, 14px nav) plus two real issues (hero headline overflow at 1728px; gold step marker and connector under 3:1 on ivory). Both real issues fixed and specs updated; the affected specs now pass.

## Known gaps (next passes)
- **Bespoke composition** for interior families: they currently inherit the system (see PAGE_MATRIX). Priorities: donate trust layout, about journey, hub pages, blog article typography.
- **Copy proposals and metric conflicts** awaiting owner decisions (CONTENT_DECISIONS).
- **Pre-existing:** hydration mismatch in the immersion hero media under reduced motion.
- **Motion:** per-page `motion.*` uses outside `FadeIn` not yet audited; parallax and sticky storytelling deferred.
- **Social cards** (`src/lib/social-card-image.tsx`) still render in Chillax.
- **Lighthouse / Web Vitals** not measured in this pass.
- **Generated noise:** `AGENTS.md` was rewritten by `next dev`; left uncommitted.

## Regression checklist status
Exercised: routes render (all 40 at 1440px, no horizontal overflow), dark mode, 390px mobile, unit tests, typecheck, lint, production build, Chromium e2e (includes cookie-consent, donate, contact, intake-dialog and newsletter-adjacent specs). Not exercised: real payment checkout and real form delivery to MailerLite/email.

# Pass 2 (2026-12-12, continued)

## What changed
1. **Eyebrows removed site-wide.** The eyebrow primitives were deleted; labels that carry information (category, journal, status, role) now sit under their headings as plain metadata; decorative padStart numbers were deleted. The last kickers went too (contact form, 404, impact timeline, social cards).
2. **Owner decisions applied** (see CONTENT_DECISIONS): canonical homepage metrics in `impact.ts`, the new two-line headline, a regenerated OG image.
3. **Donate** rebuilt as a bespoke page (see PAGE_MATRIX). Dead donate components removed.
4. **Social cards** use Bricolage Grotesque on flat teal; Chillax was removed from the repo.
5. **Hydration.** The immersion hero media and every `useReducedMotion`-branched initial state are now server/client identical (carousels start with `initial={false}`; grids rely on the motion-reduce classes).
6. **Colour system** (the brief "Updated Color System"). Implemented in `globals.css` and documented in `/DESIGN.md`:
   - The palette was integrated by retuning established token names rather than adding a parallel system.
   - Dark mode moved from neutral grey to teal-midnight.
   - Status pairs were added.
   - Focus was re-tokenized: teal-deep on light grounds, gold-light auto-scoped on dark grounds. 79 hardcoded gold rings were tokenized.
   - Composition: the footer is midnight, the partners/evidence band is the one aqua-mist ground, and info labels on teal moved from gold to teal-soft.
   - Coloured shadows and the heritage-teal glow were neutralized.
   - Five dead homepage sections that held decorative blur glows were deleted.
7. **Contrast debt cleared:**
   - Faint numerals.
   - Low-opacity meta text, now `fg-muted`.
   - Curriculum labels.
   - The Immersion Apply button, which had dark text on teal.
   - The blog author avatar, which had a translucent chip on the teal hero.
8. **Hero parallax** on the about and hub-detail photos: CSS scroll-driven (`.parallax-hero`, ~0.12×), no JS, static under reduced motion. Wrappers use `overflow: clip`, because `overflow: hidden` captures `view()`. Not applied to the `/community-hubs` portrait frame, where the overscan cropped faces.
9. **Article typography** (pre-existing bug): `@tailwindcss/typography` was installed but never registered under Tailwind v4, so blog articles rendered unstyled. It is now registered, with token-bound colours, a 37em measure and serif pull quotes.
10. **Side stripes removed** site-wide (16 places). Callouts are now full tinted boxes.

## Verification
- Typecheck, lint and vitest (606/606) pass.
- **axe-core `color-contrast`:** 28 routes × light/dark = 56 audits, **0 violations**.
- Browser screenshots: `docs/redesign/palette-screenshots/`.
- `next build` passes. Chromium e2e, first run after the palette: 860 passed and 48 failed. All 48 traced to specs pinning old palette RGB values, the old ivory footer, removed eyebrows, or metric targets that no longer exist. One real bug was found: the hero h1 `textContent` lost the space between its two lines. Specs and the bug were fixed. **Rerun after rebuild: 907 passed, 6 skipped, 1 failed.** The failure was one more stale escaped colour pattern; after fixing it, that spec passes (2/2).
- Lighthouse: not run.

## Known gaps
- Bespoke passes for the about journey, hub pages and the remaining families. Blog article typography is done.
- Sticky progressive storytelling (community-hubs "how a hub works", Academy curriculum).
- ui-ux-brand-extractor run against the references (now installed, not yet run).
- The NCD 41M vs 43M figure conflict.
