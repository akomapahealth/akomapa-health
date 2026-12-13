# Site-wide implementation, 13 December 2026

Continued the [first pass](IMPLEMENTATION_REPORT.md) on site/akomapa-2.0.
No change to the font selection, loading configuration or typography exploration.
No new dependency, merge, push or deployment.

## Second creative pass

The [walkthrough](rendered/homepage.mp4) starts on the new photographic cover.
The navigation floats over the opening, prints open a keyboard-controlled gallery,
and native scroll timelines move the cover, pulse line, portrait frames and team panorama.
The [render comparison](CREATIVE_EXPERIMENTS.md) records the crop and layout decisions.
The homepage, navigation and interior covers changed. The existing typefaces and
font loading configuration were left in place. Display sizes adapt to the new compositions.

## What changed

- The opening links lead to care steps and training. A masked photographic sequence
  follows the steps. The longer care-gap narrative remains available in a disclosure.
- Six outcome measures are paired with context and server-rendered final numbers.
  The NCD comparison offers both a chart and a keyboard-operable table.
- Shared chapter layouts support timelines, programs and research. Stories use
  asymmetric photography. The partner grid stands still. Reading progress follows
  the article. The footer uses the approved logo as a tonal relief.
- The header renders directly. Loading UI is scoped to Resources so the homepage
  can be read without hydration. Missing files are identified as unavailable and
  two existing research PDFs are linked. Repaired list and definition-list semantics.
- The [page inventory](PAGE_INVENTORY.md) separates shared and route-specific work.
  The immersion and payment pages retain their existing specialist flows.

## Evidence and outstanding work

[Browser movie](rendered/homepage.mp4) · [Comparisons](CREATIVE_EXPERIMENTS.md) ·
[Gallery](references/visual-inspiration/README.md) · [Motion system](MOTION_SYSTEM.md) ·
[Content decisions](CONTENT_REFINEMENT.md) · [Tests](TESTING_AND_VALIDATION.md)

Impeccable and the installed emil-design-eng guidance informed the composition
and interaction review. The exact emil-design-taste skill was unavailable.
The gallery index references the local handoff without copying its third-party imagery.

Next engineering pass should profile the four slow mobile routes under real media
conditions after the font work settles. Recheck the hero line breaks, mobile navigation
and chart labels with the approved typography. Resolve the flagged reporting periods,
denominators, fourth hub listing and resource availability before publication.

## Third pass: typography and homepage motion (Claude, 13 December 2026)

Builds on the second pass above without reverting it.

- **Typography:** Newsreader + Instrument Sans replace Bricolage, Plus Jakarta and Source Serif
  (three families down to two), per the approved [exploration](TYPOGRAPHY_EXPLORATION.md).
  - The homepage headline sizes from its own column (`cqi`), so each sentence holds one line from
    1728px down to 390px. At 320px it wraps to four lines without overflow.
  - One italic word per headline at most (`<em>`).
  - Base heading rules moved into `@layer base`; previously they overrode `font-*` utilities on
    every heading.
  - Codex's negative tracking, written for the grotesque, is halved for the serif.
- **Motion layer:** GSAP 3.15 (ScrollTrigger, SplitText) + Lenis. Details in
  [MOTION_SYSTEM.md](MOTION_SYSTEM.md).
  - First-visit intro (CSS only, once per session).
  - Curtain transitions on client navigations.
  - Hero recede into an inset card.
  - Masked line reveals on section headings and scrubbed word brightening on closing statements.
  - Media frames open from an inset.
  - The footer reveals from beneath.
- **Homepage composition:**
  - The care-gap close becomes a full-width statement.
  - The training line is set at display size.
  - Join is a large closing statement with the actions below a rule. The "Choose how to take part"
    label is removed (an eyebrow).
  - Framer `FadeIn` wrappers on the homepage are replaced by `data-motion` attributes, so nothing
    animates twice.
- **Footer:**
  - The mission is set as a serif statement beside the newsletter, which is no longer a card.
  - Four directory columns, with social links as labelled text links.
  - The wordmark is a flat tonal relief (no gradient, no coloured drop shadow).
  - Back to top. Legal and cookie settings are unchanged, and the FAB clearance is kept.

Next: carry `data-motion` and the italic headline accent into the interior families (About,
Hubs, Impact/NCD, Academy, Research, Donate), replacing their `FadeIn` wrappers the same way.

## Fourth pass (2026-12-13)

- Fonts reverted to Bricolage Grotesque + Plus Jakarta Sans (owner preference); Akan Noto Sans supplement kept.
- All italic headline accents removed; the training line and Akan gloss are upright.
- Intro lengthened to ~4.2s (slow wordmark rise, 2.1s pulse draw, hold, lift); hero entrance retimed after it.
- Lenis glide softened (lerp 0.072, wheel 0.88).
- Pathway strip ("Screen early, Link to care...") has no arrows.
- Care gap: pinned scrollytelling (`GapSequence`). One figure at a time while field photographs wipe over each other; progress ticks. Static list on small screens and reduced motion.
- Stories: full-bleed stacking panels; the covered story sinks and dims.
- Impact rate bars: CSS view-timeline did not advance under the Lenis/GSAP layer, leaving bars at scaleX(0). Bars now grow via ScrollTrigger site-wide (`.comparison-bar`).

## Fifth pass (2026-12-13)

- Lenis removed; native scroll. New scroll vocabulary: velocity shear on photo frames, container tilt on the research panorama.
- Five components rebuilt as a large typographic index with a cursor-trailing photo frame (`ModelIndex`).
- Pathway strip carries Phosphor Light icons (stethoscope, path, house, student) in the text colour, hidden under 48rem.

## Sixth pass (2026-12-13)

- Lenis restored (owner did not ask for it to go). Velocity shear and stacked-story dimming removed: too reactive.
- Five components: a calm connected row (hairline + node per component, photo, title, body, link); hover is colour only. Mobile: vertical rail.
- Stories: editorial spread, three ratios, text beside each photo, no overlays.
- Pathway strip: icon stacked above each label, balanced wrapping; the care line draws once on entry instead of scrubbing (it no longer sits half-drawn).
- Five components replaced again: a winding vertical journey (alternating photo/text, scroll-drawn path, dots fill on arrival).

## Interior pages, pass one (2026-12-13)

- FadeIn/FadeInStagger rebuilt on the homepage motion system (server-rendered, GSAP-revealed); framer-motion `opacity: 0` SSR is gone.
- EditorialHeading reveals by line site-wide (this also switches on the homepage headings, whose `data-motion` prop had never been forwarded).
- Interior panoramas open like homepage media frames.
- Numbered five-column grids replaced: About "Five Pillars" and Hub missions use the shared Journey; "More Than a Place to Receive Care" is a ruled index.
- Italic subtitles on the team page and the partnership quote set upright.
- Remaining `01`-style numbering is sequential content (roadmap phases, modules, program steps, legal sections) and stays for now.
