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
