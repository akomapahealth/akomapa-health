# Motion decisions

**Stack: keep Framer Motion** (already installed and used site-wide through `FadeIn` / `FadeInStagger`) plus CSS keyframes on the LCP path. No second animation runtime.

| Library | Decision | Reason |
|---|---|---|
| GSAP + ScrollTrigger | **Deferred** | No current moment needs pinning or timeline sequencing; Framer covers entrances. Revisit for one care-pathway scroll moment if added (use `useGSAP`, scoped selectors, `matchMedia`, revert on unmount). The official gsap-skills are not installed here. |
| Lenis | **Rejected for now** | Smooth scrolling adds a second rAF loop, risks anchor and sticky-header offsets, and adds nothing to a reading site. |
| Barba.js | **Rejected** | It takes over navigation and conflicts with App Router hydration, prefetch and history. |
| Vanta.js | **Rejected** | An always-on WebGL background costs battery and LCP for no content value. |
| React Bits | **Deferred** | No component adopted. If a count-up or split-text is wanted later, port the minimal source (check its license), not the catalog. |

## Rules implemented
- **Reveal visibility (bug fixed).** Reveals rendered `opacity:0` until `whileInView` fired. Now `[data-reveal]` elements are forced visible under `prefers-reduced-motion: reduce` (CSS, so there is no hydration mismatch). A `<noscript>` style shows them when JS is off.
- **Tokens:** expo ease-out `cubic-bezier(0.16,1,0.3,1)`, 600ms entrances, 16px offset, 180ms micro-interactions. Buttons scale to 0.98 on press (off under reduced motion).
- **Hero:** one CSS entrance (900ms), no JS on the LCP path. The scroll cue (an infinite bounce, plus a focusable button inside `aria-hidden`) was removed.
- **Header:** the nav underline grows from the left on hover and for open menus. No gold background flashes.

## Pass 2 (after live-site research, see MOTION_AND_INTERACTION_RESEARCH.md)
- No reference site smooth-scrolls; this confirms the decision against Lenis.
- Tokens tightened to the measured range: 500ms entrances, 60ms stagger; added `--ease-ui`, `--ease-move`, `--duration-ui`, `--duration-morph`.
- Signature moment built: the care pathway draws itself after the hero lands (CSS only).
- **React `<ViewTransition>`** (built into React 19.3 / Next 16, no new dependency): blog card image morphs into the article lead image.

## Still to do
- Audit per-page `motion.*` usages outside `FadeIn` for the same opacity-0 SSR issue.
- Deferred patterns: photo parallax, sticky storytelling (see research doc table).
