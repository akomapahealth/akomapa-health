# Validation, 13 December 2026

Local Next production builds on Node 22.23.0. No deployment, real transaction,
provider submission or analytics configuration change.

## Second creative pass

The new production build, lint, TypeScript, 607 Vitest cases and 42 Node checks passed.
All 187 targeted Playwright cases passed, including the new photo viewer keyboard,
wraparound and focus restoration check. The full first-pass suite was not repeated.
The sitemap, viewport and axe checks below were repeated on this build. All 43
pages had one h1 and returned 200. The two linked PDFs returned 200. The width
probe only flagged intentionally hidden screen-reader headings. No page overflow,
hydration errors or axe violations were reported. Main text measured 697 tokens.

An additional browser check opened and closed the gallery and navigation at
390px with reduced motion in Chromium, Firefox and WebKit. In each browser,
at 1440 × 900 with motion allowed, the photo moved 108px relative to its frame
after 400px scroll, then returned to zero on reverse scroll. The 1.03 starting
scale reached approximately 1.083 at the sample point.

## First pass checks and observed outcomes

| Check | Result |
|---|---|
| npm run build | Passed, 104 static pages generated including framework outputs. Existing Sentry config import deprecation warning. |
| npm run typecheck, npm run lint, git diff --check | Passed. |
| Vitest with two workers | 607 passed across 111 files. A concurrent run timed out, then a temporary disk-space failure interrupted a rerun. The complete lower-concurrency run passed. |
| Node script tests | 42 passed after using the isolated page fixture for the JavaScript-disabled test. |
| Initial full Playwright run | 912 passed, 6 skipped, 7 failed. Failures covered four stale definition-list queries, two disclosure/SSR checks and one ambiguous NCD value. |
| Affected suites after corrections | 201 passed, one About copy failure. Restored the founding language. Included partner grid checks in Firefox and WebKit. |
| Final focused Chromium rerun | All 48 passed including About, the seven original failures, chart/table equivalence and a new bidirectional motion and reduced-motion test. The entire suite was not repeated on the final artifact. |
| Final Chromium sitemap sweep | All 43 paths returned 200 with one h1. Unknown path returned 404. Both local PDF destinations returned 200. No runtime or hydration errors logged. |
| Automated layout and accessibility | Checked all 43 + 404 at 320, 375, 390, 768, 1024, 1440 and 1920 CSS px with motion reduced. No page overflow beyond 1px tolerance. Axe wcag2a, wcag2aa and wcag21aa reported zero violations at 1440 light and 390 dark. |
| Homepage copy | Main element innerText split on whitespace at 1440, initial disclosures closed, reduced motion. Baseline 1,033 tokens, final 695, about 33% shorter. This count includes numbers and labels. |

The browser runs used local media fixtures. For the [visual comparisons](CREATIVE_EXPERIMENTS.md)
a separate browser preview resolved Akomapa's public ImageKit photographs without
changing application configuration. The movie is a local browser recording. It
skips intervening content between scenes. Screenshots and the movie are outside public/.

## First pass performance

[Mobile Lighthouse results](../performance/lighthouse-redesign-20261213.md).
One simulated run per route using the repository's fixture runner. Accessibility
and SEO scored 100 throughout, performance 79 to 100. CLS was 0 to 0.004.
LCP exceeded 2.5s on home (4.6s), news (5.7s), programs (5.4s) and GHLTP (5.1s).
The home trace identified the header logo as its LCP element. Recheck with
actual CDN photography and the final font build before changing preload priorities.
No real-user p75 measurements or INP results are available.

## Scope limits

The six skips covered three GA consent cases, disabled Givebutter, staging Fillout
and preview-only immersion checkout. Live integrations remain unverified. The
link check covered rendered internal paths and PDFs, with no third-party link crawl.
Automated accessibility checks cannot certify WCAG compliance. Manual screen-reader
and real-device review remain open. Browser emulation covered phone layouts.
