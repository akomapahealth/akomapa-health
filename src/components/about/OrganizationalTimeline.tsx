import SectionIntro from "@/components/shared/SectionIntro";
import { timeline } from "@/data/timeline";

const years = [...new Set(timeline.map((event) => event.year))];

/** Story by year: a large sticky year on the left while that year's milestones pass on the right. */
export default function OrganizationalTimeline() {
  return (
    <section id="our-journey" aria-labelledby="timeline-heading" className="overflow-clip bg-surface-alt text-fg">
      <div className="site-container mx-auto px-4 py-20 md:py-28">
        <SectionIntro
          id="timeline-heading"
          title="Organizational Story"
          lead="From naming the NCD gap to a student-powered movement for ethical global health."
        />
        <div className="mt-14 border-t border-hairline">
          {years.map((year) => (
            <div key={year} className="grid gap-4 border-b border-hairline py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
              <p
                aria-hidden="true"
                className="font-heading text-[clamp(3.5rem,9vw,8rem)] font-medium leading-[0.85] tracking-[-0.05em] text-teal-deep/90 lg:sticky lg:top-28 lg:col-span-5 lg:self-start dark:text-teal-light"
              >
                {year}
              </p>
              <ol className="space-y-10 lg:col-span-7">
                {timeline
                  .filter((event) => event.year === year)
                  .map((event) => (
                    <li
                      key={event.id}
                      data-timeline-event={event.id}
                      data-milestone={event.milestone || undefined}
                      className="relative pl-8"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-2.5 h-3 w-3 rounded-full ${event.milestone ? "bg-gold" : "border border-teal-deep/50 dark:border-teal-light/60"}`}
                      />
                      <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] md:text-[1.75rem]">
                        <span className="sr-only">{event.year}: </span>
                        {event.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-fg-muted md:text-lg">
                        {event.description}
                      </p>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
