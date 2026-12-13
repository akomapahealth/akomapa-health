"use client";

import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import OpenImmersionInterestCta from "@/components/immersion/OpenImmersionInterestCta";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { getInvolvedHero, getInvolvedPathways } from "@/data/get-involved";

export default function GetInvolvedHero() {
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="get-involved-hero-heading"
      className="documentary-cover bg-teal-deep"
      containerClassName="documentary-layout"
    >
      <div className="documentary-image">
        <Image
          src={getInvolvedHero.image.src}
          alt={getInvolvedHero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="documentary-copy">
        <FadeIn className="lg:col-span-7 lg:pb-8">
          <EditorialHeading
            as="h1"
            id="get-involved-hero-heading"
            className="max-w-4xl text-[2.35rem] text-paper sm:text-[3rem] md:text-[3.7rem] lg:text-[4.35rem]"
          >
            {getInvolvedHero.title}
          </EditorialHeading>
          <EditorialLead className="mt-6 max-w-3xl text-paper/88 dark:text-paper/88">
            {getInvolvedHero.subtitle}
          </EditorialLead>
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <OpenImmersionInterestCta variant="amber">
              Become a Student Leader
            </OpenImmersionInterestCta>
            <EditorialButton href="#pathways" variant="outline-light">
              Explore Pathways
            </EditorialButton>
          </div>
          <p className="mt-6 text-sm text-paper/70">
            {getInvolvedPathways.length} ways to contribute — for students,
            clinicians, researchers, partners, and supporters.
          </p>
        </FadeIn>
      </div>
    </EditorialBand>
  );
}
