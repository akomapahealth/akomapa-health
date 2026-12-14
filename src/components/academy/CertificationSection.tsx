"use client";

import { uccPhoto } from "@/data/outreach";
import { Check } from "lucide-react";
import Image from "@/components/common/Image";
import { FadeIn } from "@/components/animations";
import OpenImmersionInterestCta from "@/components/immersion/OpenImmersionInterestCta";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { academyCurriculum } from "@/data/academy";

const certificationRequirements = [
  `Complete all ${academyCurriculum.modules.length} core modules`,
  "Participate in faculty and peer learning sessions",
  "Complete the closing reflection and commitment",
] as const;

export default function CertificationSection() {
  return (
    <EditorialBand
      tone="teal"
      id="certification"
      aria-labelledby="certification-heading"
      className="border-y border-paper/15 bg-teal-deep"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <FadeIn direction="up" delay={0.1} className="relative lg:col-span-5">
          <div data-motion="media" className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-teal-night lg:aspect-[4/5]">
            <Image
              src={uccPhoto(27)}
              alt="A smiling volunteer at the Abeadze outreach"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.15} className="lg:col-span-7">
          <EditorialHeading
            id="certification-heading"
            className="text-paper"
          >
            {academyCurriculum.certificationName}
          </EditorialHeading>
          <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
            {academyCurriculum.certificationDescription}
          </EditorialLead>

          <ul className="mt-10 border-t border-paper/20">
            {certificationRequirements.map((requirement) => (
              <li
                key={requirement}
                className="flex items-center gap-4 border-b border-paper/20 py-5 font-heading text-xl leading-snug text-paper md:text-2xl"
              >
                <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-night">
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                {requirement}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <OpenImmersionInterestCta variant="amber">
              Apply Now
            </OpenImmersionInterestCta>
          </div>
        </FadeIn>
      </div>
    </EditorialBand>
  );
}
