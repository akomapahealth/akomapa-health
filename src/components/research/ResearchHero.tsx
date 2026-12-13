import {
  researchPapers,
  PLOS_GLOBAL_PUBLIC_HEALTH_DOI,
} from "@/data/research-papers";
import { FadeIn } from "@/components/animations";
import {
  EditorialArrowLink,
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";

export default function ResearchHero() {
  const study = researchPapers.find(
    (paper) => paper.doi === PLOS_GLOBAL_PUBLIC_HEALTH_DOI,
  );
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="research-hero-heading"
      className="border-b border-paper/20 bg-teal-deep"
      containerClassName="py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <FadeIn className="lg:col-span-7 lg:pb-4">
          <EditorialHeading
            as="h1"
            id="research-hero-heading"
            className="max-w-4xl text-[2.1rem] text-paper sm:text-[2.75rem] md:text-[3.4rem] lg:text-[3.9rem]"
          >
            Evidence-based research driving healthcare innovation.
          </EditorialHeading>
          <EditorialLead className="mt-6 max-w-3xl text-paper/88 dark:text-paper/88">
            Our research explores student-powered healthcare models,
            community-based interventions, and leadership development programs
            that transform how care is delivered in underserved communities.
          </EditorialLead>
        </FadeIn>

        {study && (
          <div className="study-result text-paper lg:col-span-5">
            <div className="study-ring">
              <svg viewBox="0 0 200 200" aria-hidden="true" fill="none">
                <circle
                  cx="100"
                  cy="100"
                  r="91"
                  stroke="currentColor"
                  strokeOpacity=".2"
                  strokeWidth="12"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="91"
                  pathLength="100"
                  stroke="var(--color-gold-light)"
                  strokeWidth="12"
                  strokeDasharray="86.7 100"
                  transform="rotate(-90 100 100)"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  pathLength="100"
                  stroke="currentColor"
                  strokeOpacity=".65"
                  strokeWidth="3"
                  strokeDasharray=".12 .88"
                />
              </svg>
              <p className="font-heading tabular-nums text-paper">86.7%</p>
            </div>
            <p className="mt-3 max-w-md leading-relaxed">
              of 316 health professional students surveyed were willing to
              participate in student-run free clinics.
            </p>
            <p className="mt-4 text-sm text-paper/85">
              {study.journal} · {study.date}
            </p>
            <EditorialArrowLink
              tone="light"
              href={`/research/${study.slug}`}
              className="mt-3"
            >
              Read the mixed-methods study
            </EditorialArrowLink>
          </div>
        )}
      </div>
    </EditorialBand>
  );
}
