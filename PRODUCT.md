# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Akomapa Health serves prospective and current donors, institutional partners,
community collaborators, students, health professionals, and people learning
about the foundation's work. Visitors often arrive on mobile devices and may be
making high-trust decisions about donating, partnering, applying, or sharing
the mission. They need clear, credible information and an obvious safe next
step without needing prior knowledge of the organization.

## Product Purpose

The website communicates Akomapa Health Foundation's mission, programs,
evidence, leadership model, and partnership opportunities. It should help
visitors understand the foundation's impact and confidently support or join the
work. Success means that public information is accurate, financial instructions
are verified, calls to action are unambiguous, and the experience remains
coherent and usable across mobile, tablet, laptop, and large desktop screens.

## Positioning

Student-powered community health hubs, built with universities and the Ghana
Health Service, that pair longitudinal noncommunicable-disease primary care
(screen early, link to care, follow up) with ethical leadership training for
the next health workforce.

## Operating Context

Public Next.js site (App Router) with real integrations that must keep working:
Givebutter and Mobile Money donation paths, Stripe checkout for the Global
Health Immersion Program, MailerLite newsletter, contact and intake forms,
cookie consent with Google Analytics, SEO/Open Graph/structured data, and
light/dark themes. The Nkwapa clinical app and the Academy LMS are separate
products and out of scope.

## Brand Personality

Credible, humane, calm. The site should feel warm and community-rooted while
maintaining the care and institutional rigor expected of a health foundation.
Donor-facing experiences should favor clarity and reassurance over urgency or
spectacle.

## Anti-references

- Gimmicky checkout experiences that obscure whether a payment is manual or automated.
- Placeholder, inferred, or unverified financial details, handles, links, or success states.
- Generic AI-style decoration, random icons, nested card grids, and motion without purpose.
- Edge-to-edge content on tablets and laptops that makes pages feel unfinished or difficult to scan.
- Low-quality partner-logo screenshots, stretched marks, inconsistent logo boxes, or misleading stand-in identities.
- Dense institutional layouts that sacrifice warmth, readability, or a clear next action.

## Design Principles

1. Earn trust with verified content and explicit interaction states.
2. Make the safest next action the clearest action.
3. Preserve Akomapa's established visual language while reducing inconsistency and duplication.
4. Give stories, evidence, and calls to action enough space to remain readable at every viewport.
5. Represent partners and communities accurately; omit a visual identity rather than invent one.

## Evidence on Hand

Verified and safe to feature:
- Homepage impact metrics (canonical; other pages align to them): 3,000+
  people screened, 600+ identified, 75%+ connected to ongoing care, 80%+
  followed up, 4 community health hubs, 300+ students trained.
- Field photography in `public/highlights/` and the ImageKit library.
- Named team, faculty, hub leaders and blog authors in `src/data/`.
- Partner names and logos in `src/data/`.

Do not invent testimonials, metrics, partners or bios beyond these sources.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Support keyboard navigation, visible focus, meaningful
landmarks and labels, sufficient contrast, reduced-motion preferences, useful
alternative text, readable line lengths, and layouts that work without
horizontal scrolling from 375px mobile widths through large desktop screens.
