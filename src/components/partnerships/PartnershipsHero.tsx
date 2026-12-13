"use client";

import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialButton,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { partnershipsHeroContent } from "@/data/partnerships";

const ctaVariantMap = {
  amber: "amber",
  teal: "outline-light",
} as const;

export default function PartnershipsHero() {
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="partnerships-hero-heading"
      className="border-b border-paper/20 bg-teal-deep"
      containerClassName="py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <FadeIn className="lg:col-span-6">
          <EditorialHeading
            as="h1"
            id="partnerships-hero-heading"
            className="max-w-4xl text-[2.35rem] text-paper sm:text-[3rem] md:text-[3.7rem] lg:text-[4.35rem]"
          >
            {partnershipsHeroContent.heading}
          </EditorialHeading>
          <p className="mt-4 font-heading text-xl font-medium text-gold-light md:text-2xl">
            {partnershipsHeroContent.subtitle}
          </p>
          <EditorialLead className="mt-5 max-w-3xl text-paper/88 dark:text-paper/88">
            {partnershipsHeroContent.description}
          </EditorialLead>
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            {partnershipsHeroContent.ctas.map((cta) => (
              <EditorialButton
                key={cta.label}
                href={cta.href}
                variant={ctaVariantMap[cta.variant]}
              >
                {cta.label}
              </EditorialButton>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="relative lg:col-span-6">
          <div className="field-frame study-photo relative aspect-[4/3] overflow-clip">
            <Image
              src={partnershipsHeroContent.image.src}
              alt={partnershipsHeroContent.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center" }}
            />
          </div>
          <div className="study-print" aria-hidden="true">
            <Image
              src="/highlights/Akomapa-2.jpg"
              alt=""
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </EditorialBand>
  );
}
