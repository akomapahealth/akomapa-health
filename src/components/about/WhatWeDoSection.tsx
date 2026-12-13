import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { whatWeDoCategories } from "@/data/about";
import Journey from "@/components/shared/Journey";

export default function WhatWeDoSection() {
  return (
    <EditorialBand
      tone="cream"
      marker="04"
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
    >
      <div className="max-w-3xl">
        <EditorialHeading id="what-we-do-heading">
          Five Pillars of Our Work
        </EditorialHeading>
        <EditorialLead className="mt-5">
          We develop ethical leaders, strengthen communities, advance research,
          drive innovation, and build equitable partnerships.
        </EditorialLead>
      </div>

      <Journey
        stops={whatWeDoCategories.map((category) => ({
          title: category.title,
          body: category.description,
          href: category.href,
          cta: "Learn more",
        }))}
      />
    </EditorialBand>
  );
}
