import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { BRAND } from "@/config/brand";

export default function MissionVisionSection() {
  return (
    <EditorialBand
      tone="cream"
      marker="02"
      id="mission-vision"
      aria-labelledby="mission-vision-heading"
    >
      <div className="max-w-3xl">
        <EditorialEyebrow className="text-teal-deep dark:text-teal-light">
          Purpose &amp; Direction
        </EditorialEyebrow>
        <EditorialHeading id="mission-vision-heading" className="mt-4">
          Mission &amp; Vision
        </EditorialHeading>
        <EditorialLead className="mt-5">
          Our mission and vision anchor every program, partnership, and community
          we serve.
        </EditorialLead>
      </div>

      <dl className="mt-12 grid border-y border-night/15 lg:grid-cols-12 dark:border-paper/20">
        <div className="py-8 lg:col-span-5 lg:pr-12">
          <dt className="font-subheading text-sm font-semibold tracking-normal text-teal-deep dark:text-teal-light">
            Our Mission
          </dt>
          <dd className="mt-5 font-heading text-xl font-medium leading-relaxed text-night dark:text-paper md:text-2xl">
            {BRAND.mission}
          </dd>
        </div>

        <div className="border-t border-night/15 py-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 dark:border-paper/20">
          <dt className="font-subheading text-sm font-semibold tracking-normal text-[#765500] dark:text-gold-light">
            Our Vision
          </dt>
          <dd className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/85 dark:text-mist/85 md:text-xl">
            {BRAND.vision}
          </dd>
        </div>
      </dl>
    </EditorialBand>
  );
}
