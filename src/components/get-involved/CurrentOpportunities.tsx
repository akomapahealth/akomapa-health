"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarClock } from "lucide-react";
import {
  FadeIn,
  FadeInStagger,
  FadeInStaggerItem,
} from "@/components/animations";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { getInvolvedOpportunities } from "@/data/get-involved";

const opportunityCtaClassName =
  "group inline-flex min-h-11 items-center font-subheading text-sm font-semibold tracking-normal text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light";

export default function CurrentOpportunities() {
  return (
    <EditorialBand
      tone="white"
      marker="02"
      aria-labelledby="opportunities-heading"
    >
      <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
        <EditorialEyebrow>Current Opportunities</EditorialEyebrow>
        <EditorialHeading id="opportunities-heading" className="mt-4">
          Open now — start where you are
        </EditorialHeading>
        <EditorialLead className="mx-auto mt-5 max-w-2xl">
          These pathways are actively welcoming new people. Applications and
          inquiries are reviewed on a rolling basis.
        </EditorialLead>
      </FadeIn>

      <FadeInStagger
        className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-10"
        staggerDelay={0.08}
      >
        {getInvolvedOpportunities.map((opportunity) => (
          <FadeInStaggerItem key={opportunity.id} className="h-full">
            <article className="flex h-full flex-col border-t-2 border-teal pt-6 dark:border-teal-light">
              <span className="inline-flex w-fit min-h-9 items-center gap-1.5 border border-teal/30 px-3 py-1.5 font-subheading text-sm font-semibold tracking-normal text-teal dark:border-teal-light/40 dark:text-teal-light">
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                {opportunity.status}
              </span>

              <h3 className="mt-4 font-heading text-xl font-medium text-night dark:text-paper">
                {opportunity.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-ink/80 dark:text-mist/75">
                {opportunity.description}
              </p>

              <div className="mt-auto pt-6">
                {opportunity.id === "student-leader-cohort" ||
                opportunity.opensImmersionInterest ? (
                  <OpenIntakeCta
                    request={{
                      formType: "get_involved",
                      pathway: "student_leadership",
                      contextId: opportunity.id,
                    }}
                    appearance="text-link"
                  >
                    {opportunity.ctaLabel}
                  </OpenIntakeCta>
                ) : opportunity.id === "faculty-mentorship" ? (
                  <OpenIntakeCta
                    request={{
                      formType: "get_involved",
                      pathway: "faculty_mentorship",
                      contextId: opportunity.id,
                    }}
                    appearance="text-link"
                  >
                    {opportunity.ctaLabel}
                  </OpenIntakeCta>
                ) : opportunity.id === "partnership-inquiries" ? (
                  <OpenIntakeCta
                    request={{
                      formType: "partnership_request",
                      category: "research",
                      contextId: opportunity.id,
                    }}
                    appearance="text-link"
                  >
                    {opportunity.ctaLabel}
                  </OpenIntakeCta>
                ) : opportunity.external && opportunity.ctaHref ? (
                  <a
                    href={opportunity.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={opportunityCtaClassName}
                  >
                    {opportunity.ctaLabel}
                    <ArrowUpRight
                      className="ml-1.5 h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                ) : opportunity.ctaHref ? (
                  <Link
                    href={opportunity.ctaHref}
                    className={opportunityCtaClassName}
                  >
                    {opportunity.ctaLabel}
                    <ArrowRight
                      className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
              </div>
            </article>
          </FadeInStaggerItem>
        ))}
      </FadeInStagger>
    </EditorialBand>
  );
}
