import ClosingCall from "@/components/shared/ClosingCall";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import PageIntro from "@/components/shared/PageIntro";
import PaperSpread from "@/components/shared/PaperSpread";
import ResourcesLibrary from "@/components/resources/ResourcesLibrary";
import { resources } from "@/data/resources";

export default function Content() {
  return (
    <div data-rebrand-page className="bg-background text-foreground">
      <PageIntro
        id="resources-hero-heading"
        layout="split"
        title="Resources for community care."
        lead={
          <p>
            Research and materials from Akomapa&apos;s community health hubs, free to read,
            download and share.
          </p>
        }
        media={<div className="resources-spread"><PaperSpread /></div>}
      />

      <EditorialBand
        tone="white"
        aria-labelledby="resources-library-heading"
        containerClassName="py-16 md:py-24 lg:py-28"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <EditorialHeading id="resources-library-heading">The library</EditorialHeading>
              <EditorialLead className="mt-5">
                Read a summary here, then download the full text or open the original.
              </EditorialLead>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <ResourcesLibrary resources={resources} />
          </div>
        </div>
      </EditorialBand>

      <ClosingCall
        id="resources-share-heading"
        statement="Have a resource that could help?"
        body="We're gathering guides and materials from our teams and adding them here as they're ready. If you have something to share, tell us."
        actions={[
          { label: "Share a resource", href: "/contact?type=resource#contact-form" },
          { label: "Explore our research", href: "/research" },
        ]}
      />
    </div>
  );
}
