"use client";

import {
  FadeIn,
  FadeInStagger,
  FadeInStaggerItem,
} from "@/components/animations";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import { partnershipPhilosophyContent } from "@/data/partnerships";

export default function PartnershipPhilosophy() {
  return (
    <EditorialBand
      tone="cream"
      aria-labelledby="partnership-philosophy-heading"
    >
      <SectionIntro
        id="partnership-philosophy-heading"
        title={partnershipPhilosophyContent.heading}
        lead={partnershipPhilosophyContent.description}
      />

      <FadeInStagger
        className="mt-14 grid border-t border-hairline sm:grid-cols-2"
        staggerDelay={0.08}
      >
        {partnershipPhilosophyContent.principles.map((principle) => (
          <FadeInStaggerItem
            key={principle.title}
            direction="up"
            className="border-b border-hairline py-9 sm:pr-10 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-10"
          >
            <article>
              <h3 className="font-heading text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-none tracking-[-0.035em] text-fg">
                {principle.title}
              </h3>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-fg-muted md:text-lg">
                {principle.description}
              </p>
            </article>
          </FadeInStaggerItem>
        ))}
      </FadeInStagger>

      <FadeIn delay={0.15}>
        <blockquote className="mt-16 max-w-4xl">
          <p data-motion="words" className="font-heading text-[clamp(2rem,4.4vw,4rem)] font-medium leading-[1.05] tracking-[-0.035em] text-teal-deep dark:text-teal-light">
            &ldquo;{partnershipPhilosophyContent.quote.text}&rdquo;
          </p>
          <cite className="mt-5 block text-sm font-semibold not-italic text-fg-muted">
            {partnershipPhilosophyContent.quote.attribution}
          </cite>
        </blockquote>
      </FadeIn>
    </EditorialBand>
  );
}
