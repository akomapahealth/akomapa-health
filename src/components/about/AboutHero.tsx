import Image from "@/components/common/Image";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { aboutHero } from "@/data/about";

export default function AboutHero() {
  return (
    <EditorialBand
      tone="teal"
      aria-labelledby="about-hero-heading"
      className="border-b border-paper/20 bg-teal-deep"
      containerClassName="pt-14 pb-0 md:pt-20 md:pb-0 lg:pt-24 lg:pb-0"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
        <div className="lg:col-span-7">
          <EditorialHeading
            as="h1"
            id="about-hero-heading"
            className="max-w-4xl text-[2.35rem] text-paper sm:text-[3rem] md:text-[3.7rem] lg:text-[4.35rem]"
          >
            {aboutHero.headline}
          </EditorialHeading>
        </div>
        <EditorialLead className="lg:col-span-5 text-paper/88 dark:text-paper/88">
          {aboutHero.openingParagraph}
        </EditorialLead>

        <div className="relative lg:col-span-12">
          <div className="field-frame panorama about-panorama">
            <Image
              src="/highlights/Akomapa-69.jpg"
              alt="Akomapa student leaders and community partners working together"
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "50% 44%" }}
            />
          </div>
        </div>
      </div>
    </EditorialBand>
  );
}
