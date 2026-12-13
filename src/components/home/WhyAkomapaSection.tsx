import { FadeIn } from "@/components/animations";
import {
  HomeBand,
  HomeEyebrow,
  HomeHeading,
  HomeLead,
} from "@/components/home/_home-ui";
import { cn } from "@/lib/utils";

type WhyAkomapaStep = Readonly<{
  marker: string;
  accent: "teal" | "gold";
  title: string;
  body: string;
}>;

const whyAkomapaSteps = [
  {
    marker: "01",
    accent: "teal",
    title: "Catch cases earlier",
    body: "We screen for hypertension, diabetes, and related risk factors so communities can identify preventable complications before they become emergencies.",
  },
  {
    marker: "02",
    accent: "gold",
    title: "Close the loop to care",
    body: "We track referrals, linkage to care, and follow-up so outreach does not end at screening day.",
  },
  {
    marker: "03",
    accent: "teal",
    title: "Train ethical health leaders",
    body: "We prepare students and professionals to lead community-centered NCD prevention, education, data collection, referral support, and patient advocacy.",
  },
] as const satisfies readonly WhyAkomapaStep[];

const markerAccentClasses: Record<WhyAkomapaStep["accent"], string> = {
  teal:
    "border-teal-deep bg-teal-deep text-paper dark:border-teal-light dark:bg-teal-light dark:text-night-deep",
  gold:
    "border-gold-deep bg-gold text-night dark:border-gold-light dark:bg-gold-light dark:text-night-deep",
};

export default function WhyAkomapaSection() {
  const headingId = "why-akomapa-heading";

  return (
    <HomeBand tone="white" marker="02" aria-labelledby={headingId}>
      <FadeIn>
        <div className="max-w-3xl">
          <HomeEyebrow>Why Akomapa</HomeEyebrow>
          <HomeHeading id={headingId} className="mt-4">
            One model. Two challenges. Lasting impact.
          </HomeHeading>
          <HomeLead className="mt-6">
            Most interventions focus on either community care or professional
            training. Akomapa brings both together. Through Community Learning
            &amp; Care Hubs, we support early NCD detection, referral, follow-up,
            and health education while training student leaders and health
            professionals to serve with clinical competence, cultural humility,
            and ethical leadership.
          </HomeLead>
        </div>
      </FadeIn>

      <ol className="mt-14 grid list-none gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-0">
        {whyAkomapaSteps.map((step, index) => (
          <FadeIn
            as="li"
            key={step.marker}
            delay={index * 0.08}
            className={cn(
              "relative min-w-0",
              index === whyAkomapaSteps.length - 1 &&
                "md:col-span-2 lg:col-span-1",
            )}
          >
            <div className="relative h-full pt-2 md:pr-6">
              <span
                aria-hidden="true"
                data-accent={step.accent}
                className={cn(
                  "relative z-10 flex h-11 w-11 items-center justify-center rounded-full border font-subheading text-sm font-semibold tabular-nums",
                  markerAccentClasses[step.accent],
                )}
              >
                {step.marker}
              </span>
              {index < whyAkomapaSteps.length - 1 ? (
                <span
                  aria-hidden="true"
                  data-testid="why-akomapa-connector"
                  className="absolute left-14 top-[1.9rem] z-0 hidden h-px bg-fg/60 lg:block lg:-right-2"
                />
              ) : null}
              <h3 className="mt-6 font-heading text-2xl font-medium leading-snug text-fg">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-fg-muted">
                {step.body}
              </p>
            </div>
          </FadeIn>
        ))}
      </ol>

      <FadeIn delay={0.1}>
        <p className="mt-16 max-w-3xl border-t border-hairline pt-8 font-serif text-2xl italic leading-snug text-fg md:text-3xl">
          Akomapa is building healthier communities by caring for today&apos;s
          patients and preparing tomorrow&apos;s NCD-ready health leaders.
        </p>
      </FadeIn>
    </HomeBand>
  );
}
