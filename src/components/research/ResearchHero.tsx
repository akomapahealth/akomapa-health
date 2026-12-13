import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";

export default function ResearchHero() {
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="research-hero-heading"
      className="border-b border-paper/20 bg-teal-deep"
      containerClassName="py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
        <FadeIn className="lg:col-span-7 lg:pb-4">
          <EditorialEyebrow tone="gold" className="text-gold-light">
            Research &amp; Innovation
          </EditorialEyebrow>
          <EditorialHeading
            as="h1"
            id="research-hero-heading"
            className="mt-5 max-w-4xl text-[2.1rem] text-paper sm:text-[2.75rem] md:text-[3.4rem] lg:text-[3.9rem]"
          >
            Evidence-based research driving healthcare innovation.
          </EditorialHeading>
          <EditorialLead className="mt-6 max-w-3xl text-paper/88 dark:text-paper/88">
            Our research explores student-powered healthcare models,
            community-based interventions, and leadership development programs
            that transform how care is delivered in underserved communities.
          </EditorialLead>
        </FadeIn>

        <FadeIn direction="left" delay={0.15} className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-paper/25 bg-teal-deep lg:aspect-[4/5]">
            <Image
              src="/highlights/Akomapa-61.jpg"
              alt="Research and data collection in community settings"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </FadeIn>
      </div>
    </EditorialBand>
  );
}
