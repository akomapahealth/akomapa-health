"use client";

import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { hubActivities } from "@/data/community-hubs";

export default function HubActivities() {
  return (
    <EditorialBand
      className="overflow-clip"
      tone="white"
      marker="02"
      id="hub-activities"
      aria-labelledby="hub-activities-heading"
      containerClassName="chapter-layout"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="hub-activities-heading">
            Learning, Care, and Partnership in Action
          </EditorialHeading>
          <EditorialLead className="mt-5">
            From screening and education to mentorship and innovation pilots,
            hub activity connects community priorities with student leadership
            development.
          </EditorialLead>
        </div>
      </FadeIn>

      <ol className="grid border-t border-night/15 dark:border-paper/20">
        {hubActivities.map((activity) => (
          <li
            key={activity.id}
            className="border-b border-night/15 grid gap-3 py-7 sm:grid-cols-[2fr_3fr] sm:gap-8 dark:border-paper/20"
          >
            <h3 className="font-heading text-lg font-medium text-night dark:text-paper">
              {activity.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink/80 dark:text-mist/80">
              {activity.description}
            </p>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
