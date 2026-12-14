import PageIntro from "@/components/shared/PageIntro";
import {
  PublicationArticleMeasure,
  PublicationBackLink,
  PublicationDocumentActions,
  PublicationMeta,
} from "@/components/publication";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { getDoiUrl, type ResearchPaper } from "@/data/research-papers";
import DeferredPdfViewer from "./DeferredPdfViewer";

export default function ResearchPaperContent({
  paper,
}: {
  paper: ResearchPaper;
}) {
  const downloadName = `${paper.slug}.pdf`;
  const doiUrl = paper.doi ? getDoiUrl(paper.doi) : null;
  const publisherUrl = paper.publisherUrl ?? doiUrl;

  return (
    <article data-rebrand-page className="bg-background text-foreground">
      <PageIntro
        id="research-paper-heading"
        className="page-intro--long"
        title={paper.title}
        lead={<p className="font-semibold text-teal-deep dark:text-teal-light">{paper.journal ?? "Research Paper"}</p>}
        footer={
          <div className="space-y-6">
            <PublicationMeta
              className="text-fg-muted [&_dd]:text-fg"
              items={[
                { label: "Authors", value: paper.authors },
                {
                  label: "Published",
                  value: `Published: ${paper.date}`,
                  dateTime: paper.publishedAt,
                },
                ...(paper.doi && doiUrl
                  ? [
                      {
                        label: "DOI",
                        value: (
                          <a
                            href={doiUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center underline decoration-teal/50 underline-offset-4 transition-colors hover:decoration-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                          >
                            DOI: {paper.doi}
                          </a>
                        ),
                      },
                    ]
                  : []),
              ]}
            />
            <PublicationBackLink href="/research">Back to Research</PublicationBackLink>
          </div>
        }
      />

      <EditorialBand
        tone="cream"
        aria-labelledby="research-abstract-heading"
        containerClassName="py-12 md:py-16 lg:py-20"
      >
        <PublicationArticleMeasure className="max-w-3xl">
          <EditorialHeading
            as="h2"
            id="research-abstract-heading"
            className="mt-3"
          >
            Abstract
          </EditorialHeading>
          <EditorialLead className="mt-5 text-ink dark:text-mist">
            {paper.abstract}
          </EditorialLead>

          {paper.citation ? (
            <figure
              data-testid="research-citation"
              className="mt-8"
            >
              <figcaption className="font-subheading text-sm font-semibold tracking-normal text-teal-deep dark:text-teal-light">
                Cite this paper
              </figcaption>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink dark:text-mist/90 sm:text-base">
                {paper.citation}
                {doiUrl ? <span className="break-all"> {doiUrl}</span> : null}
              </p>
            </figure>
          ) : null}

          <PublicationDocumentActions
            className="mt-8 border-t border-night/10 pt-6 dark:border-paper/15"
            aria-label="Research paper actions"
            actions={[
              {
                href: "#pdf-viewer",
                label: "View PDF",
                variant: "primary",
              },
              ...(publisherUrl
                ? [
                    {
                      href: publisherUrl,
                      label: `Read on ${paper.publisherName ?? paper.journal ?? "publisher site"}`,
                      external: true,
                    },
                  ]
                : []),
              {
                href: paper.pdfUrl,
                label: "Download PDF",
                download: downloadName,
              },
              {
                href: paper.pdfUrl,
                label: "Print PDF",
                external: true,
              },
            ]}
          />
        </PublicationArticleMeasure>

        <div className="mx-auto mt-10 w-full max-w-5xl">
          <DeferredPdfViewer pdfUrl={paper.pdfUrl} />
        </div>
      </EditorialBand>
    </article>
  );
}
