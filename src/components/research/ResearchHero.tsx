import { researchPapers, PLOS_GLOBAL_PUBLIC_HEALTH_DOI } from "@/data/research-papers";
import { EditorialArrowLink } from "@/components/shared/EditorialPrimitives";
import PageIntro from "@/components/shared/PageIntro";

export default function ResearchHero() {
  const study = researchPapers.find((paper) => paper.doi === PLOS_GLOBAL_PUBLIC_HEALTH_DOI);
  return (
    <PageIntro
      id="research-hero-heading"
      layout="split"
      rule={false}
      title="Evidence that changes how care is delivered."
      lead={
        <p>
          We study student-powered care, community interventions and
          leadership training, and publish what we find.
        </p>
      }
      media={
        study ? (
          <div className="study-result mx-auto max-w-md text-fg lg:ml-auto lg:mr-0">
            <div className="study-ring text-teal-deep dark:text-teal-light">
              <svg viewBox="0 0 200 200" aria-hidden="true" fill="none">
                <circle cx="100" cy="100" r="91" stroke="currentColor" strokeOpacity=".14" strokeWidth="12" />
                <circle
                  cx="100"
                  cy="100"
                  r="91"
                  pathLength="100"
                  stroke="var(--color-gold)"
                  strokeWidth="12"
                  strokeDasharray="86.7 100"
                  transform="rotate(-90 100 100)"
                />
                <circle cx="100" cy="100" r="80" pathLength="100" stroke="currentColor" strokeOpacity=".5" strokeWidth="3" strokeDasharray=".12 .88" />
              </svg>
              <p className="font-heading tabular-nums text-fg">86.7%</p>
            </div>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              of 316 health professional students surveyed were willing to
              participate in student-run free clinics.
            </p>
            <p className="mt-3 text-sm text-fg-muted">
              {study.journal} · {study.date}
            </p>
            <EditorialArrowLink href={`/research/${study.slug}`} className="mt-3">
              Read the mixed-methods study
            </EditorialArrowLink>
          </div>
        ) : null
      }
    />
  );
}
