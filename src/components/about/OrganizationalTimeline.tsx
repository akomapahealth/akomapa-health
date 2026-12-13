import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { timeline } from "@/data/timeline";

export default function OrganizationalTimeline() {
  return (
    <EditorialBand
      className="overflow-clip"
      tone="white"
      marker="03"
      id="our-journey"
      aria-labelledby="timeline-heading"
      containerClassName="chapter-layout"
    >
      <div className="space-y-6">
        <div>
          <EditorialHeading id="timeline-heading">
            Organizational Story
          </EditorialHeading>
        </div>
        <EditorialLead className="max-w-md">
          From identifying the NCD epidemic to building a student-powered
          movement for ethical global health leadership.
        </EditorialLead>
      </div>

      <ol className="border-t border-night/15 dark:border-paper/20">
        {timeline.map((event) => (
          <li
            key={event.id}
            data-timeline-event={event.id}
            data-milestone={event.milestone || undefined}
            className="grid gap-5 border-b border-night/15 py-7 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[10rem_minmax(0,1fr)] lg:py-9 dark:border-paper/20"
          >
            <div className="flex items-baseline gap-3 sm:block">
              <p className="font-heading text-2xl font-medium text-teal-deep dark:text-teal-light sm:mt-3">
                {event.year}
              </p>
            </div>
            <div className="max-w-3xl">
              <h3 className="font-heading text-xl font-medium text-night dark:text-paper md:text-2xl">
                {event.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink/80 dark:text-mist/80 md:text-lg">
                {event.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </EditorialBand>
  );
}
