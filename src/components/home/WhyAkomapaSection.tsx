import Image from "@/components/common/Image";
import { HomeBand, HomeHeading, HomeLead } from "@/components/home/_home-ui";
import { cn } from "@/lib/utils";

type WhyAkomapaStep = Readonly<{
  id: string;
  marker: string;
  accent: "teal" | "gold";
  title: string;
  body: string;
}>;

const whyAkomapaSteps = [
  {
    id: "screening",
    marker: "01",
    accent: "teal",
    title: "Screen for risk",
    body: "Teams check for hypertension, diabetes, and related risks. A screening result can signal the need for further assessment.",
  },
  {
    id: "linkage",
    marker: "02",
    accent: "gold",
    title: "Connect people to care",
    body: "Teams make referrals and track whether people reach ongoing primary care.",
  },
  {
    id: "follow-up",
    marker: "03",
    accent: "teal",
    title: "Follow up",
    body: "Community outreach and home visits help teams stay in touch with patients after screening day.",
  },
] as const satisfies readonly WhyAkomapaStep[];

const markerAccentClasses: Record<WhyAkomapaStep["accent"], string> = {
  teal: "border-teal-deep bg-teal-deep text-paper dark:border-teal-light dark:bg-teal-light dark:text-night-deep",
  gold: "border-gold-deep bg-gold text-night dark:border-gold-light dark:bg-gold-light dark:text-night-deep",
};

export default function WhyAkomapaSection() {
  const headingId = "why-akomapa-heading";

  return (
    <HomeBand
      tone="white"
      className="overflow-clip"
      aria-labelledby={headingId}
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <HomeHeading id={headingId} data-motion="lines">
          How care continues.
        </HomeHeading>
        <HomeLead>
          At our Community Learning &amp; Care Hubs, students learn ethical
          leadership alongside health professionals at every step of care.
        </HomeLead>
      </div>

      <div className="care-story mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="care-film relative overflow-clip bg-surface-alt">
          {[47, 48, 73].map((photo) => (
            <Image
              key={photo}
              src={`/highlights/Akomapa-${photo}.jpg`}
              alt=""
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 46vw, 94vw"
            />
          ))}
        </div>
        <ol className="grid list-none gap-12">
          {whyAkomapaSteps.map((step, index) => (
            <li
              key={step.marker}
              id={step.id}
              className="relative grid scroll-mt-[36svh] grid-cols-[auto_1fr] items-start gap-5 md:gap-8"
            >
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
                  className="absolute top-11 -bottom-12 left-[1.375rem] w-px bg-fg/60"
                />
              ) : null}
              <div>
                <h3 className="font-heading text-2xl font-medium leading-snug text-fg">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-fg-muted">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p id="training" data-motion="words" className="mt-16 scroll-mt-[36svh] max-w-5xl font-heading text-[clamp(1.9rem,3.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.035em] text-fg">
        Students practise listening, patient advocacy, and culturally respectful
        care throughout the journey.
      </p>
    </HomeBand>
  );
}
