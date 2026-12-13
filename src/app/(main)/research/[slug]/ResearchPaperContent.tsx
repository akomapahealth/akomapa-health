import Breadcrumb from "@/components/layout/Breadcrumb";
import {
  PublicationArticleMeasure,
  PublicationBackLink,
  PublicationDocumentActions,
  PublicationMeta,
} from "@/components/publication";
import {
  EditorialBand,
  EditorialEyebrow,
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
      <div className="site-container mx-auto">
        <Breadcrumb />
      </div>

      <EditorialBand
        tone="teal"
        aria-labelledby="research-paper-heading"
        className="border-b border-paper/20 bg-teal-deep"
        containerClassName="py-14 sm:py-16 md:py-20 lg:py-24"
      >
        <PublicationBackLink href="/research" tone="light">
          Back to Research
        </PublicationBackLink>

        <EditorialEyebrow tone="gold" className="text-gold-light">
          {paper.journal ?? "Research Paper"}
        </EditorialEyebrow>
        <EditorialHeading
          as="h1"
          id="research-paper-heading"
          className="mt-5 max-w-4xl text-[1.85rem] text-paper sm:text-[2.35rem] md:text-[2.85rem] lg:text-[3.25rem]"
        >
          {paper.title}
        </EditorialHeading>
        <PublicationMeta
          className="mt-5 text-paper/85 [&_dd]:text-paper"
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
                        className="inline-flex min-h-11 items-center underline decoration-gold-light/60 underline-offset-4 transition-colors hover:decoration-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                      >
                        DOI: {paper.doi}
                      </a>
                    ),
                  },
                ]
              : []),
          ]}
        />
      </EditorialBand>

      <EditorialBand
        tone="cream"
        aria-labelledby="research-abstract-heading"
        containerClassName="py-12 md:py-16 lg:py-20"
      >
        <PublicationArticleMeasure className="max-w-3xl">
          <EditorialEyebrow className="text-teal-deep dark:text-teal-light">
            Summary
          </EditorialEyebrow>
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
              className="mt-8 border-l-2 border-gold pl-5 sm:pl-6"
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
