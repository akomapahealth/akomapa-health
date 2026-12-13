import Image from "@/components/common/Image";
import { HomeBand, HomeHeading } from "@/components/home/_home-ui";

const visionPriorities = [
  "Compassionate care",
  "Continuous access",
  "Ethical leadership",
] as const;

export default function VisionSection() {
  const headingId = "vision-heading";

  return (
    <HomeBand
      tone="white"
      marker="07"
      aria-labelledby={headingId}
      data-vision-section
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-8">
          <div data-vision-statement>
            <HomeHeading
              id={headingId}
              className="max-w-4xl text-[2.6rem] md:text-[3.9rem] lg:text-[5rem]"
              data-motion="words"
            >
              Every community{" "}
              <span className="vision-window me-[0.25em]" aria-hidden="true">
                <Image
                  src="/highlights/Akomapa-73.jpg"
                  alt=""
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </span>
              deserves high-quality chronic disease care.
            </HomeHeading>
          </div>
        </div>

        <div className="lg:col-span-4">
          <p
            data-vision-copy
            className="text-base leading-relaxed text-fg-muted md:text-lg"
          >
            We envision fewer preventable complications from hypertension,
            diabetes, and other chronic diseases as more people gain access to
            continuous primary care.
          </p>
        </div>
      </div>

      <div>
        <ul
          aria-label="Vision priorities"
          data-vision-priorities
          data-motion="rise"
          className="mt-14 grid border-y border-night/15 sm:grid-cols-3 dark:border-paper/20"
        >
          {visionPriorities.map((priority, index) => (
            <li
              key={priority}
              className={`flex items-center gap-4 border-night/15 py-5 sm:px-6 dark:border-paper/20 ${
                index > 0 ? "border-t sm:border-l sm:border-t-0" : ""
              }`}
            >
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
              />
              <span className="font-heading text-lg font-medium">
                {priority}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </HomeBand>
  );
}
