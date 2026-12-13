# Content decisions

Policy: no factual copy changed in this pass. The work so far is composition, type and color. Copy edits below are **proposals** awaiting approval, because several strings are wired into SEO metadata, social-card alt text and tests.

## Proposed copy (not yet applied)
| Where | Current | Proposed | Why held |
|---|---|---|---|
| Homepage H1 (`BRAND.heroHeadline`) | Advancing Noncommunicable Disease Prevention & Care | Care that continues. Leaders who serve. | Also referenced in `src/lib/seo.ts` social-image alt text describing the static OG screenshot; the OG image must be regenerated together with it |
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

Nothing was invented or replaced. The inconsistent metrics are still displayed as before and need an owner decision.
