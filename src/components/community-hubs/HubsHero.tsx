"use client";

import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { communityHubsListing } from "@/data/community-hubs";

export default function HubsHero() {
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="community-hubs-hero-heading"
      className="documentary-cover bg-teal-deep"
      containerClassName="documentary-layout"
    >
      <div className="documentary-image">
        <Image
          src="/highlights/Akomapa-62.jpg"
          alt="Akomapa community health hub volunteers serving community members"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="documentary-copy">
        <FadeIn className="lg:col-span-7 lg:pb-8">
          <EditorialHeading
            as="h1"
            id="community-hubs-hero-heading"
            className="max-w-4xl text-[2.35rem] text-paper sm:text-[3rem] md:text-[3.7rem] lg:text-[4.35rem]"
          >
            {communityHubsListing.headline}
          </EditorialHeading>
          <EditorialLead className="mt-7 max-w-3xl text-paper/88 dark:text-paper/88">
            {communityHubsListing.subheadline}
          </EditorialLead>
        </FadeIn>
      </div>
    </EditorialBand>
  );
}
