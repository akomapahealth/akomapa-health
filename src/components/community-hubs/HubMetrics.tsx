"use client";

import { FadeIn } from "@/components/animations";
import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import type { CommunityHub } from "@/lib/types";

const metricConfig = [
  { key: "communityMembersServed" as const, label: "Community members served" },
  { key: "studentsTrained" as const, label: "Students trained" },
  { key: "communitiesReached" as const, label: "Communities reached" },
  { key: "partnersEngaged" as const, label: "Partners engaged" },
] as const;

type HubMetricsProps = {
  hub: CommunityHub;
};

export default function HubMetrics({ hub }: HubMetricsProps) {
  const description =
    hub.status === "in-development"
      ? "This hub is in development. Metrics will grow as programs launch and community partnerships expand."
      : "Key indicators of community reach, student leadership development, and partnership engagement at this hub.";

  return (
    <EditorialBand
      tone="onyx"
      marker="01"
      id="hub-metrics"
      aria-labelledby="hub-metrics-heading"
      className="bg-teal-deep"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="hub-metrics-heading">
            Hub Metrics
          </EditorialHeading>
          <EditorialLead className="mt-5 text-paper/80 dark:text-paper/80">
            {description}
          </EditorialLead>
        </div>
      </FadeIn>

      <dl data-hub-metrics data-motion="stagger" className="mt-8 grid gap-3 grid-cols-2 lg:grid-cols-4">
        {metricConfig.map(({ key, label }, index) => (
          <div
            key={key}
            data-motion-item
            className={`flex min-h-40 flex-col-reverse justify-between rounded-2xl p-4 md:p-6 ${
              index === 0 ? "bg-gold text-gold-ink" : "bg-paper/[0.07] text-paper ring-1 ring-paper/10"
            }`}
          >
            <dt className={`font-subheading text-sm font-semibold tracking-normal ${index === 0 ? "text-gold-ink/80" : "text-paper/70"}`}>
              {label}
            </dt>
            <dd className={`font-heading text-[clamp(2rem,5.5vw,4.75rem)] font-medium leading-none tracking-[-0.05em] ${index === 0 ? "" : "text-gold-light"}`}>
              <AnimatedMetric value={hub.metrics[key]} suffix={hub.metricMinimums?.includes(key) ? "+" : ""} />
            </dd>
          </div>
        ))}
      </dl>
    </EditorialBand>
  );
}
