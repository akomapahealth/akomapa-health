# Motion system

## GSAP + Lenis layer (December 2026)

GSAP 3.15 (ScrollTrigger, SplitText) and Lenis sit on top of the CSS scroll timelines below.
Lenis smooths wheel and trackpad input only (lerp 0.072, wheel 0.88) on GSAP's ticker; touch keeps
native momentum, and dialogs, Radix scroll areas and `[data-lenis-prevent]` scroll natively. Hover
motion stays minimal (colour only): hovers are seen dozens of times a visit. Under
`prefers-reduced-motion`, none of the layer runs and the server markup is the finished state.

| Piece | File | Behaviour |
|---|---|---|
| Smooth scroll | `src/components/motion/SmoothScroll.tsx` | Lenis; new routes start at the top |
| Plugins and defaults | `src/lib/motion/gsap.ts` | `expo.out`, 1.1s default; `MOTION_OK` media query |
| Scroll director | `src/components/motion/ScrollDirector.tsx` | Markup opt-in, re-scanned per route: `data-motion="lines"` (SplitText masked line rise), `"words"` (scrubbed word brightening for statements), `"rise"` (children in sequence), `"media"` (inset frame opens, image settles), `"reveal-under"` (footer contents drift up), `"tilt"` (a wide photo tips back in perspective and lies flat as it arrives), `data-speed` (image parallax), `"draw"` (SVG path draws once), `"line"` (connector rule draws from its start); `.comparison-bar` grows from the left |
| Journey | `src/components/shared/Journey.tsx` + ScrollDirector `[data-journey]` (home model, About pillars, Hub missions; text-only variant without photos) | A winding SVG path (non-scaling stroke) down the centre column draws with scroll; each stop's dot fills when the line reaches it; stops alternate photo/text sides. Mobile: straight rail. Hover: photo scales 1.035, title colour, arrow nudges |
| Interior reveals | `src/components/animations/FadeIn.tsx` | FadeIn/FadeInStagger are now plain server markup (`data-motion="fade"`/`"stagger"`) animated by ScrollDirector, so they share the homepage easing and are visible without JS. `EditorialHeading` reveals by line by default (`motion="none"` opts out); SplitText runs with `aria: "none"` so headings keep their plain accessible name |
| Care gap | `src/components/home/GapSequence.tsx` | Pinned scrollytelling: one figure at a time, photos wipe over each other, progress ticks |
| First-visit intro | `src/components/motion/SiteIntro.tsx`, `src/app/motion.css` | CSS only, once per session (inline script sets `html[data-intro-seen]`). The wordmark rises, a gold pulse line draws, and the midnight panel lifts with a bowed edge. `pointer-events: none` throughout; the hero entrance waits for it |
| Route change | `src/app/(main)/template.tsx` | Client navigations only: a teal curtain lifts with the same bowed edge and the page rises in. Not on first load |
| Hero recede | `src/components/home/HeroInteractive.tsx` | Scrubbed: the full-bleed opening clips to a rounded inset card while the photo drifts and the copy lifts away |

Rules: animate transforms, opacity and clip-path only. Each element gets either a GSAP effect or a
CSS view-timeline animation, never both (the hero drift moved from CSS to GSAP). SplitText runs
with `autoSplit`, so lines re-split after font loading and resize, and it keeps an `aria-label` with
the unsplit text. Don't put `data-motion` on content in the first viewport; the hero has its own
CSS entrance.

## CSS scroll timelines (first pass)

Native scrolling owns the playhead. Keep links, numbers, text and focus rings readable
at every point. Shared timings and easing come from globals.css and the existing
motion utilities. See [library decisions](MOTION_DECISIONS.md).

| Surface | Trigger and fallback |
|---|---|
| Opening and field photography | The opening recede is now GSAP (above). Interior images travel from −6% to +6% at 1.14 scale inside clipped frames. |
| Care | On screens at least 64rem wide and 44rem high, the frame holds at 16svh. Named view timelines reveal successive photographs as the corresponding steps enter. Reverse scroll unwinds the same transition. A single photograph and the ordered list stand alone. |
| Statistics | The server sends final values. Keep suffixes and the accessible value stable during interpolation. Comparison bars grow from the left on entry. The table preserves the same data. |
| Navigation | The floating masthead narrows after the first 10px without changing its height. Initiative links change the adjacent photograph on hover or keyboard focus. No magnetic targets. |
| Reading | Article progress follows the article's contain range. Short screens release sticky chapter introductions. |
| Footer | The flat tonal wordmark rises out of a clip on entry and warms to teal on hover. The contents drift up from beneath the closing section (GSAP). Static under reduced motion. |

Use prefers-reduced-motion and feature queries for view timelines. Verify keyboard
links, backscroll, short landscape screens, JS disabled for key figures, and both
color themes. Keep layout independent of animation completion.

The opening uses a staggered line reveal followed by supporting copy, actions and a
fan of prints. Opening the prints invokes a native modal dialog with previous/next,
left/right keys and Escape. Only the selected large photograph is mounted. The
pulse stroke draws as the pathway enters. The team panorama opens from a centered
mask. The survey ring traces the reported percentage once, with its text always
visible. None of these effects adds an autoplay timer.
