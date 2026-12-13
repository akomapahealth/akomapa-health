# Reference audit

Extraction date: 2026-12-12. Source: the nine provided `references/DESIGN*.md` style studies.

**Method and honesty note.** At the time of this audit the `ui-ux-brand-extractor` skill was not installed. It has since been installed globally, but no extraction has been run yet. Every observation below comes from the provided files, not from the live websites. Live comparison is open (see "Not yet done"). `DESIGN.md` and `DESIGN 3.md` are byte-identical (both Superhuman) and are weighted once, giving eight unique sources.

| File | Source | What we adopt | What we reject | Fit (1–5) |
|---|---|---|---|---|
| DESIGN.md / DESIGN 3.md | Superhuman | Warm parchment canvas, light-cut display weight (≈460), photography doing the emotional work, one disciplined CTA color | Maroon/violet palette, glass product cards | 4 |
| DESIGN 2.md | ElevenLabs | Eggshell canvas, hairline borders, flat cards, quiet type, pill buttons | Voice/AI motifs, Waldenburg (unlicensed) | 4 |
| DESIGN 4.md | Phantom | Capsule geometry for controls only, focused nav | Lavender palette, mascot, pill-everything | 2 |
| DESIGN 5.md | Caldera | Confident type scale at section openings | Ultrabold compressed display, orange, halftones | 1 |
| DESIGN 6.md | Tedy | Human warmth in photo framing | Raspberry pink, glows, candy pastels | 2 |
| DESIGN 7.md | Mollie | Spacious editorial asymmetry, photographic proof | Espresso/orange, mono labels as costume | 3 |
| DESIGN 8.md | Function Health | Clinical-editorial warmth, serif reserved for testimony, process presentation | Financier/Ftbase (proprietary), terracotta replacing teal | 5 |
| DESIGN 9.md | Seed | Science-first restraint, chromatic silence, small research labels | Forest/lime rebrand, packaging motifs | 4 |

**Shared signal across the strongest fits** (Function, Seed, Superhuman, ElevenLabs): a warm off-white ground, a light-to-medium display weight instead of bold, hairline structure instead of shadows, and one accent used sparingly. That signal became the Akomapa system, expressed in Akomapa's own teal and gold.

**Additional references.** React Bits, GSAP skills, Lenis, Barba and Vanta are evaluated in `MOTION_DECISIONS.md`. Referro Styles was not browsed in this pass.

**Intake for future references.** Drop new `DESIGN*.md` files into `references/`. Each pass: identify the source, compare against the live site, add a row here (adopt / reject / fit), and change `src/app/globals.css` tokens only if the shared signal changes. Never paste a foreign token file into global CSS. Precedence: Akomapa brand and content truth > accessibility, performance and security > this direction > reference patterns.

## Live-site pass (2026-12-12)
The eight sources, plus React Bits, Vanta and Barba, were visited with Playwright: computed type, easing, hover, scroll, menus and navigation. Results are in `MOTION_AND_INTERACTION_RESEARCH.md`. Confirmed against the files: light display weights (Superhuman 440, ElevenLabs 300, Function 300, Seed 350) and serif reserved for accent clauses (Function).

## Not yet done
- `styles.referro.design` did not resolve (DNS); Referro not reviewed.
- Brand-extractor skill run. It is now installed globally (`~/.claude/skills`, `~/.agents/skills`), along with the official GSAP skills, but **no extraction has been run yet**.
