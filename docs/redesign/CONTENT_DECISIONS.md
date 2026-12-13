# Content decisions

Historical record. [Current copy and verification notes](CONTENT_REFINEMENT.md) supersede the proposal and pre-alignment flags below.

## Owner decisions applied (2026-12-12)
- **Homepage metrics are canonical.** `src/data/impact.ts` now matches the homepage: 3,000+ screened, 600+ identified, 75%+ connected to care, 80%+ followed up, 4 hubs, 300+ students. The old "Referrals Completed 200+" and "Follow-ups Delivered 150+" entries were replaced, and the future-vision baseline for hubs went from 3 to 4. Definitions and denominators are still not published on the site. [VERIFY]
- **Homepage headline** is now "Care that continues. Leaders who serve.", set as two lines. The OG image `public/images/og-homepage.jpg` was regenerated from the redesigned page, and the OG alt text was updated in `seo.ts`, `seo-routes.ts` and the e2e spec.
- **Eyebrows/kickers removed site-wide.** Informational labels (category, journal, status, role) moved below their headings as plain metadata.

Copy edits below remain **proposals**.

## Proposed copy (not yet applied)
| Where | Current | Proposed | Why held |
|---|---|---|---|
| Care Gap essay (homepage) | Three paragraphs, ~170 words | One sentence plus the three sourced stats, with "Read the evidence" linking to `/ncd-impact` | Needs an owner's sign-off on what moves to `/ncd-impact` |

## Measurable claims: provenance and flags
| Claim (where) | Source in repo | Status |
|---|---|---|
| 3,000+ screened (home, impact) | `src/data/impact.ts`, `TransformationalImpactSection.tsx` | Repo-consistent; no date or definition shown. [VERIFY] |
| 600+ identified (home) | Hardcoded in `TransformationalImpactSection.tsx` | Not in `impact.ts`. [VERIFY] |
| 75%+ connected to care, 80%+ followed up (home) | Hardcoded in the same file | **Inconsistent:** `impact.ts` reports "Referrals Completed 200+" and "Follow-ups Delivered 150+"; 75% of 600 would be ~450. Denominator and definition needed. [VERIFY] |
| 4 hubs (home) | `TransformationalImpactSection.tsx` | **Inconsistent:** `impact.ts` `futureVision` baseline says 3 connected hubs. [VERIFY] |
| 300+ students trained (home, impact) | `impact.ts` | Repo-consistent. [VERIFY] date |
| 74% of global deaths are NCDs (home) | `homepage-narrative.ts` → WHO NCD fact sheet | Sourced |
| 43M killed by NCDs in 2021 (philosophy) vs 41M per year (NCD Impact) | Page data | **Inconsistent** figures and years across pages. [VERIFY] against the current WHO fact sheet |

Nothing was invented. The homepage-vs-impact.ts conflicts were resolved by the owner decision above. The NCD death figure (43M in 2021 on `/philosophy` vs 41M per year on `/ncd-impact`) is still open.
