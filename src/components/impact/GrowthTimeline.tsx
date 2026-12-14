"use client";

import { EditorialBand } from "@/components/shared/EditorialPrimitives";
import SectionIntro from "@/components/shared/SectionIntro";
import { timeline } from "@/data/timeline";

export default function GrowthTimeline() {
  return (
    <EditorialBand
      className="overflow-clip"
      tone="white"
      id="growth-timeline"
      aria-labelledby="growth-timeline-heading"
    >
      <SectionIntro
        id="growth-timeline-heading"
        title="A timeline of growth"
        lead="From an observed gap in global health education to a movement of ethical leaders and community health hubs."
      />

      <ol
        data-growth-timeline
        data-reveal
        data-motion="stagger"
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {timeline.map((event) => (
          <li
            key={event.id}
            data-reveal
            data-motion-item
            data-timeline-event={event.id}
            className="flex h-full flex-col rounded-[1.5rem] border border-hairline bg-canvas p-7"
          >
            <p className="font-heading text-[clamp(2.75rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.045em] text-teal-deep dark:text-teal-light">
              {event.year}
            </p>
            <h3 className="mt-8 font-heading text-xl font-medium tracking-[-0.02em] text-fg md:text-2xl">
              {event.title}
            </h3>
            {event.milestone ? (
              <p className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-gold-deep dark:text-gold-light">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                />
                Milestone
              </p>
            ) : null}
            <p className="mt-3 text-base leading-relaxed text-fg-muted">
              {event.description}
            </p>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
