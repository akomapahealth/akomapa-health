"use client";

import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { timeline } from "@/data/timeline";

export default function GrowthTimeline() {
  return (
    <EditorialBand
      tone="white"
      marker="04"
      id="growth-timeline"
      aria-labelledby="growth-timeline-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialEyebrow>Our Journey</EditorialEyebrow>
          <EditorialHeading id="growth-timeline-heading" className="mt-4">
            A timeline of growth
          </EditorialHeading>
          <EditorialLead className="mt-5">
            From an observed gap in global health education to a growing
            movement of ethical leaders and community health hubs.
          </EditorialLead>
        </div>
      </FadeIn>

      <ol
        data-growth-timeline
        className="mt-14 space-y-0 border-t border-night/15 dark:border-paper/20"
      >
        {timeline.map((event, index) => (
          <li
            key={event.id}
            data-timeline-event={event.id}
            className="border-b border-night/15 py-8 dark:border-paper/20 lg:py-10"
          >
            <FadeIn>
              <div className="grid gap-4 sm:grid-cols-[7rem_1fr] sm:gap-8">
                <div>
                  <p className="font-heading text-sm font-medium tracking-normal text-teal dark:text-teal-light">
                    {event.year}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-2 block font-subheading text-xs font-bold tracking-[0.2em] text-teal/45 dark:text-teal-light/50"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium text-night dark:text-paper md:text-xl">
                    {event.title}
                  </h3>
                  {event.milestone ? (
                    <p className="mt-1 font-subheading text-sm font-semibold tracking-normal text-gold-deep dark:text-gold-light">
                      Milestone
                    </p>
                  ) : null}
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75 dark:text-mist/75 md:text-base">
                    {event.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
