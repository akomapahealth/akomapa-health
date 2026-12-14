"use client";

import { FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import PathwayCard from "@/components/get-involved/PathwayCard";
import { getInvolvedPathways } from "@/data/get-involved";

export default function PathwaysGrid() {
  return (
    <EditorialBand
      id="pathways"
      tone="cream"
      className="overflow-clip scroll-mt-20"
      aria-labelledby="pathways-heading"
    >
      <SectionIntro
        id="pathways-heading"
        title="Find the way you want to contribute"
        lead={`${getInvolvedPathways.length} pathways for different goals and levels of time. Every one strengthens ethical global health leadership.`}
      />

      <FadeInStagger className="mt-14 border-t border-hairline" staggerDelay={0.08}>
        {getInvolvedPathways.map((pathway) => (
          <FadeInStaggerItem key={pathway.id}>
            <PathwayCard
              id={pathway.id}
              icon={pathway.icon}
              title={pathway.title}
              description={pathway.description}
              audience={pathway.audience}
              ctaLabel={pathway.ctaLabel}
              ctaHref={pathway.ctaHref}
              external={pathway.external}
              opensImmersionInterest={pathway.opensImmersionInterest}
              accent={pathway.accent}
              featured={pathway.featured}
            />
          </FadeInStaggerItem>
        ))}
      </FadeInStagger>
    </EditorialBand>
  );
}
