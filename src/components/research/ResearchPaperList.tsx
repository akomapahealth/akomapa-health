import { FadeIn } from "@/components/animations";
import { PublicationEntry } from "@/components/publication";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import {
  getResearchPaperSummary,
  researchPapers,
} from "@/data/research-papers";

export default function ResearchPaperList() {
  return (
    <EditorialBand
      className="overflow-clip"
      tone="cream"
      marker="01"
      aria-labelledby="research-publications-heading"
      containerClassName="chapter-layout"
    >
      <FadeIn>
        <EditorialHeading
          id="research-publications-heading"
          className="max-w-3xl"
        >
          Research Publications
        </EditorialHeading>
        <EditorialLead className="mt-5 max-w-3xl">
          Read the studies behind our approach to student-led community care.
        </EditorialLead>
      </FadeIn>

      <div className="max-w-5xl">
        {researchPapers.map((paper, index) => (
          <FadeIn key={paper.id} delay={index * 0.05}>
            <PublicationEntry
              href={`/research/${paper.slug}`}
              eyebrow={paper.journal}
              title={paper.title}
              description={getResearchPaperSummary(paper)}
              image={paper.image}
              imageAlt={paper.title}
              ctaLabel="Read Paper"
              meta={[
                { label: "Authors", value: paper.authors },
                {
                  label: "Published",
                  value: paper.date,
                  dateTime: paper.publishedAt,
                },
              ]}
            />
          </FadeIn>
        ))}
      </div>
    </EditorialBand>
  );
}
