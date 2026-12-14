"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import SectionIntro from "@/components/shared/SectionIntro";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import { getInvolvedOpportunities } from "@/data/get-involved";

const opportunityCtaClassName =
  "group inline-flex min-h-11 items-center font-subheading text-sm font-semibold tracking-normal text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light";

export default function CurrentOpportunities() {
  return (
    <EditorialBand
      tone="white"
      aria-labelledby="opportunities-heading"
    >
      <SectionIntro
        id="opportunities-heading"
        title="Open now. Start where you are."
        lead="Welcoming new people today. Applications and inquiries are reviewed on a rolling basis."
        className="mb-14"
      />

      <FadeInStagger
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        staggerDelay={0.08}
      >
        {getInvolvedOpportunities.map((opportunity) => (
          <FadeInStaggerItem key={opportunity.id} className="h-full">
            <article className="flex h-full flex-col rounded-[1.5rem] border border-hairline bg-canvas p-7 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-teal-deep/40">
              <span className="inline-flex w-fit min-h-8 items-center gap-2 rounded-full bg-teal-deep/[0.07] px-3 text-sm font-semibold text-teal-deep dark:bg-teal-light/10 dark:text-teal-light">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal motion-safe:animate-pulse" />
                {opportunity.status}
              </span>

              <h3 className="mt-6 font-heading text-[1.6rem] font-medium leading-tight tracking-[-0.025em] text-fg">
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
                    title="Opens in a new tab"
                    rel="noopener noreferrer"
                    className={`${opportunityCtaClassName} underline underline-offset-4`}
                  >
                    {opportunity.ctaLabel}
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
