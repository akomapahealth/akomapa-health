# Page matrix

Historical first pass. See [current coverage](PAGE_INVENTORY.md) for the December 13 rollout.

Route inventory comes from `src/app/**/page.tsx` (40 routes). Every listed route was rendered at 1440px light; key routes were also checked in dark mode and at 390px. "System" means the route inherits the new tokens, type, primitives, header and footer. "Bespoke" means its own composition was redesigned beyond that.

| Route | Visitor intent | Status | Notes / next |
|---|---|---|---|
| `/` | Understand, then donate, partner or join | **Bespoke** | Two-line headline; split hero + pathway; aqua-mist evidence band; editorial Why sequence; deep-teal impact band; values caption fixed. Next: condense the Care Gap essay (approval needed), pathway motion |
| `/about` | Origin, mission | System | Next: editorial journey, long hero paragraph |
| `/about/team` | People directory | System | Verify bio disclosure keyboard behavior |
| `/philosophy` | Ethics, principles | System | NCD figure conflicts with `/ncd-impact` |
| `/community-hubs` | Hub overview | System | |
| `/community-hubs/ucc`, `/ug`, `/nhp` | Site-specific hubs | System | Overlaid-panel hero; consider aligning with the split hero |
| `/academy` | Program and apply | System | |
| `/programs` and 4 program pages | Program detail | System | Gold stubs removed; decorative numbering remains in steps |
| `/research`, `/research/[slug]` | Evidence | System | |
| `/ncd-impact`, `/impact` | Proof | System | Metric conflicts (see CONTENT_DECISIONS) |
| `/partnerships`, `/partnerships/corporate-sponsorship` | Partner route | System | |
| `/get-involved` | Pathways | System | Forms untouched |
| `/donate` | Give | **Bespoke** | Split teal hero with gift-path choice (Partners monthly / one-time), proof strip, sticky Givebutter checkout beside the impact list, MTN MoMo band, corporate band. Payment integrations unchanged |
| `/contact` | Reach out | System | Form untouched |
| `/news`, `/news/[id]` | Updates | System | Nested 404 double header fixed |
| `/blog`, `/blog/[slug]` | Essays | System | Article typography pass next |
| `/resources`, `/roadmap` | Library, plan | System | Roadmap: illegible 8% photo wash removed |
| `/privacy`, `/terms`, `/cookie-policy` | Legal | System | Text untouched by policy |
| `/global-health-immersion-program` (+ `/payment-terms`) | Apply, pay | System | Hero-media hydration mismatch under reduced motion **fixed**; Apply button contrast fixed |
| 404 (root + `(main)`) | Recover | **Bespoke** | Empty placeholder box removed; added `(main)/not-found.tsx` |
| `/sentry-example-page` | Internal | Intentionally unchanged | Not a public page |
| Header, mobile drawer, footer | All | **Bespoke** | Footer always on teal-midnight (both themes); column numbers removed |
