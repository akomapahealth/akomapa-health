# Motion and interaction research

Date: 2026-12-12. Companion to `MOTION_DECISIONS.md` (library choices) and `DESIGN_SYSTEM.md` (tokens).

## Method and limits

- **Tooling.** Playwright-driven headless Chromium at 1440×900 (desktop) and 390×844 (mobile, touch emulation). Probe scripts are kept outside the repo (session scratchpad).
- **What each site was put through:**
  - load timing
  - detection of motion libraries in the page (globals, script sources, root classes)
  - computed `transition` and `animation` values across up to 5,000 elements (real easing curves and durations, not guesses)
  - wheel input sampled every 50ms to detect smoothed scrolling
  - element displacement over a 400px scroll to detect parallax
  - elements hidden below the fold (reveal candidates)
  - computed-style diffs on hover for a nav link, a button and an image card
  - dropdown open on hover, captured at 250ms and settled
  - one internal route change, timed and checked for client-side navigation
  - mobile menu open, captured at 120ms and settled
  - sticky sections scrubbed in 4 frames
- **Reveal timing.** For three sites with hidden below-fold content, opacity and translate were sampled every 40ms after scrolling the element into view.
- **Labels used below:**
  - **Observed:** measured or seen in a capture.
  - **Inferred:** a reading of what was measured, or a judgement.
- **Limitations:**
  - **Headless rendering.** It cannot judge perceived smoothness, GPU compositing quality or trackpad inertia.
  - **Heuristics.** The probes are heuristics: the `fixed`/`sticky` list includes cookie banners and modals, and "reveal candidates" include inactive carousel and tab panels.
  - **Cookie walls.** Consent dialogs partially covered some captures (Function Health, Phantom, Seed promo modal).
  - **Probe failures.** On Seed, hover and dropdown probes timed out because a modal intercepted pointer events.
  - **styles.referro.design did not resolve** (`ERR_NAME_NOT_RESOLVED`); not studied.
  - **GitHub repositories.** Lenis and gsap-skills were read through the GitHub API (README and SKILL.md), not by browsing demos.
  - **Missing skill.** `ui-ux-brand-extractor` is not installed in this environment, so its extraction procedure was not run.

## Findings by source

Easing values are the computed `transition-timing-function` most used on the page. Durations are the most common `transition-duration` values.

| Source | Libraries detected (observed) | Easing / durations (observed) | Notable behavior (observed) |
|---|---|---|---|
| Superhuman | Next.js; no GSAP/Lenis | `ease`/`ease-in-out` 0.2s on links. Hero fade 0.3s `cubic-bezier(0.191,0.703,0.704,0.952)`. Row-in 0.3s `cubic-bezier(0.16,1,0.3,1)` | Nav and CTA hover = underline appears + color darkens, no movement. Sticky 67px header. H1 64px at weight 440 |
| ElevenLabs | Next.js | Tailwind default `cubic-bezier(0.4,0,0.2,1)` at 0.15s (225 elements) and 0.3s. `fadeIn 0.25s ease-out` | Mega-menu opens on hover and **blurs the page behind it** (250ms capture already settled). Client-side navigation, 519ms. H1 Waldenburg 44px weight 300 |
| Phantom | No library detected; `scroll-behavior: smooth` | `cubic-bezier(0.22,1,0.36,1)` 0.4s | Floating pill nav. Hero art plane moves 73px per 400px of scroll (**parallax**, ~0.18). Sticky card stacks. Client navigation, 303ms |
| Caldera | Framer site, view-transition CSS present | `cubic-bezier(0.44,0,0.56,1)` 0.1–0.2s | Mostly static; compressed ultrabold display |
| Tedy | none detected | `cubic-bezier(0.22,1,0.36,1)` 0.16–0.42s | **Reveal:** 28px rise + fade, 84% complete at 128ms, done by ~300ms, no stagger. Images, text and links in one block move 80px per 400px (**parallax ~0.2**). Hero photo slow zoom (18s). Full page reload on navigation (≈5s) |
| Mollie | Framer site, view-transition CSS present | very few CSS transitions (Framer drives motion in JS) | Centered testimonial carousel with peeking neighbors; serif quotes |
| Function Health | three.js present | `ease` 0.15–0.24s (207 elements) | Floating pill nav over full-bleed photo. Button hover is a fill swap (terracotta ↔ ivory) in 0.2s. Serif italic for the accent clause ("*on your schedule*"). Mobile menu is a full ivory sheet with stacked pill CTAs, fully open by 120ms. Full reload on navigation |
| Seed | Next.js; `scroll-behavior: smooth` | `cubic-bezier(0.75,0,0.25,1)` 0.6s; `ease-in-out` 0.2–0.3s | Weight-350 type; promo modal on entry |
| React Bits | — | `cubic-bezier(0.23,1,0.32,1)` 0.2s on ~600 elements; hover 0.12–0.15s | Documentation shell. Hover = color + background lift in 150ms, transform in 120ms |
| Vanta | three.js | `ease` 0.1s | Full-viewport WebGL background (the thing we are rejecting) |
| Barba | — | `ease` 0.45s | Docs page; the library swaps containers between pages |
| Lenis (README) | — | default `lerp 0.1`, or `duration 1.2` with an expo-out ease | Runs on native scroll so `position: sticky` and anchors keep working. `respectReducedMotion: true` by default |
| gsap-skills (SKILL.md files) | — | — | `useGSAP` with a scoped ref; revert on unmount; animate transform and opacity only; pin sparingly; small `scrub` values; refresh only when layout changes |

### Cross-site observations

1. **No reference site hijacks scroll (observed).** On every site, one 600px wheel tick moved `scrollY` the full 600px within 50ms, with no lerped tail. Phantom, Seed and Superhuman use CSS `scroll-behavior: smooth`, which only affects anchor jumps.
   - *Inferred:* the premium feel in this set does not come from smooth-scroll libraries.
2. **Hover feedback is color, underline or fill; almost never movement (observed).** This held on Superhuman, Function Health, ElevenLabs and React Bits. Durations range from 120 to 240ms.
3. **The dominant entrance curve is a strong ease-out (observed).** The 0.16/1/0.3/1 and 0.22/1/0.36/1 families appear on Superhuman, Phantom and Tedy. The one reveal measured completes in about 300ms over 28px.
   - *Inferred:* our earlier 600ms was slower than the set.
4. **Parallax appears only on art and photography (observed: Phantom, Tedy), at a rate of about 0.2.** Text is never offset alone.
5. **Route changes have no visible transition on any reference (observed).** At 150ms after the click, the destination was already painted or still loading. Two Framer-built sites ship view-transition CSS, but no transition was seen on the path tested.
6. **Navigation is a sticky or floating bar that stays put (observed).** None hid on scroll-down. Mega-menus open on hover (ElevenLabs, React Bits); Superhuman and Function Health did not open on hover.
7. **Editorial rhythm (observed in captures):**
   - one idea per viewport
   - display type at light weights (300–440)
   - serif reserved for testimony and accent clauses
   - generous empty space around photography
   - numbers shown static, with no count-up seen

## What we adopt for Akomapa, and where

| Pattern | Purpose | Akomapa location | Status |
|---|---|---|---|
| Strong ease-out entrances, short travel (16px, 500ms) | Direct attention without delaying reading | `FadeIn` / `FadeInStagger` site-wide (tokens lowered from 600ms/80ms to 500ms/60ms) | **Done** |
| **Care pathway draws itself** (node pops in, then the hairline extends; left→right, 180ms per step, after the hero lands) | Communicates the model as a *sequence*: screen → link → follow up, with leadership training as the parallel track | Homepage hero strip (`HeroSlide.tsx`, `.pathway-node` / `.pathway-line`) | **Done**; CSS only, text never hidden, static under reduced motion |
| **Shared-element morph** (blog card image → article lead image, 450ms `--ease-move`) | Continuity: the reader sees *the same story* open | `BlogCard`, `BlogFeaturedPost` → `BlogPost` via React `<ViewTransition>` | **Done.** Unpaired snapshots suppressed. The article image no longer fades in, since it is the LCP element |
| Hover = underline or fill change, no lift | Feedback without layout jitter | Header nav (underline), buttons (fill) | **Done** in pass 1 |
| Image scale inside a fixed mask on card hover (1.02–1.03, 500ms) | Signals the whole card is a link | Blog, hub and research cards (already present) | Kept |
| Full-sheet mobile menu, fast (≤200ms) | Task focus on small screens | `MobileNav` | Kept; timing already within range |
| Photo parallax ~0.15–0.2 | Depth in the photographic story | Candidate: hub detail hero image, About journey photographs | **Deferred.** Needs a scroll-linked approach that respects reduced motion; not worth a library yet |
| Sticky progressive storytelling | Walk through a process while its visual holds | Candidate: `/community-hubs` "how a hub works", Academy curriculum | **Deferred** to the interior bespoke passes |
| Mega-menu page dim/blur | Focus while choosing a destination | Header dropdowns | **Rejected for now.** Blurring the page on every hover is heavy for a reading site |
| Count-up numbers | — | Impact metrics | **Rejected.** No reference does it; it delays reading the proof |
| Smooth-scroll library (Lenis), page-swap library (Barba), WebGL backgrounds (Vanta) | — | — | **Rejected** (see MOTION_DECISIONS) |

## Motion system (implemented in `src/app/globals.css`, mirrored in `src/lib/motion/tokens.ts`)

| Token | Value | Use |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Things arriving: reveals, hero entrance, pathway nodes |
| `--ease-ui` | `cubic-bezier(0.23, 1, 0.32, 1)` | Hover, press, menus |
| `--ease-move` | `cubic-bezier(0.65, 0, 0.35, 1)` | Things travelling on screen: morphs, drawn lines |
| `--duration-micro` | 160ms | Color, underline, press feedback |
| `--duration-ui` | 220ms | Menus, popovers, drawers |
| `--duration-morph` | 450ms | Shared-element morph, line draws |
| `--duration-enter` | 500ms | Scroll and hero entrances |
| `--stagger-step` | 60ms | Sibling reveals (pathway steps use 180ms: that sequence is the message) |
| Reveal offset | 16px | `ENTER_OFFSET` in tokens.ts |
| Scroll trigger | 20% visible, once; any intersection for tall stagger grids | `defaultScrollViewport` / `defaultStaggerScrollViewport` |

**Reduced motion.**
- Reveals render visible: the `[data-reveal]` CSS override.
- Pathway marks are static.
- All view-transition animations are disabled.
- Hover feedback stays, because color is not motion.

**Rules.**
- Animate transform and opacity only.
- Never hide text that carries content behind a delay.
- No animation on the LCP element.
- One signature moment per page at most.

## Repeat observations on 13 December 2026

Chromium, 1440 × 900 and 390 × 844. Used the UI/UX Brand Extractor DOM probe,
hovered navigation, then compared initial and scrolled frames after a 650px wheel
gesture. These are landing page samples. Site updates can differ from gallery captures.

| Live sample | Observation and decision |
|---|---|
| [Function Health](https://www.functionhealth.com/) | Floating navigation holds its position as film gives way to ordered steps. Akomapa links each opening label to a care step and lets photographs change beside the text. |
| [Superhuman](https://superhuman.com/) | A restrained 200ms link darkening sits above a large change of scene. Keep the drawer quick and leave the large movements to imagery. |
| [ElevenLabs](https://elevenlabs.io/) | Light demo controls change background in 150ms. The chart and table share a compact switch, with persistent units and a visible selected state. |
| [Mollie](https://www.mollie.com/), [Phantom](https://phantom.com/) | Media yields to proof and navigation stays findable. Use a stable partner grid. The extracted 2px Mollie heading was unrepresentative. |
| [Tedy](https://tedy.app/), [Caldera](https://caldera.xyz/) | Tedy moves from large editorial imagery to a numerical argument. Keep that shift in scale but avoid dense tile groupings around health outcomes. |
| [M&C Saatchi Abel](https://www.mcsaatchiabel.co.za/), [ALNF](https://alnf.org/) | Mobile page ends showed contact photography and a donation action above a blue closing panel respectively. The supplied giant mark belongs to a separate capture. Place actions before the imprint so visitors can leave without passing through decoration. |

Seed and Ada served access challenges. Referro did not resolve and Chat for Impact
failed certificate validation. No live interaction claims for those sites. The
[gallery index](references/visual-inspiration/README.md) distinguishes still-image
inspiration from these observations. No reference media ships with the app.
