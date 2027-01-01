"use client";

import {
  FadeIn,
  FadeInStagger,
  FadeInStaggerItem,
} from "@/components/animations";
import TargetProgress from "@/components/impact/TargetProgress";
import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { leadershipImpact } from "@/data/impact";
import { parseMetricDisplayValue } from "@/lib/impact/parseMetricValue";

const metricDividerClasses = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t lg:border-l lg:border-t-0",
  "border-t sm:border-l lg:border-l",
  "border-t lg:border-l",
] as const;

export default function LeadershipImpactSection() {
  return (
    <EditorialBand
      tone="teal"
      marker="02"
      id="leadership-impact"
      aria-labelledby="leadership-impact-heading"
      className="bg-teal-deep"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading
            id="leadership-impact-heading"
            className="text-paper"
          >
            Students trained to lead with a good heart
          </EditorialHeading>
          <p className="mt-2 font-subheading text-sm font-semibold tracking-normal text-paper/65">
            Current results
          </p>
          <EditorialLead className="mt-5 text-mist/80 dark:text-mist/80">
            Leadership development is not separate from care delivery. Students
            grow by serving alongside communities, faculty mentors, and partner
            institutions across countries.
          </EditorialLead>
        </div>
      </FadeIn>

      <FadeInStagger className="mt-12" staggerDelay={0.08}>
        <dl
          data-leadership-impact-metrics
          className="grid border-y border-paper/25 sm:grid-cols-2 lg:grid-cols-3"
        >
          {leadershipImpact.metrics.map((metric, index) => {
            const { value, prefix, suffix } = parseMetricDisplayValue(
              metric.currentValue,
            );
            return (
              <FadeInStaggerItem
                key={metric.id}
                direction="up"
                className={`flex min-h-44 flex-col justify-between border-paper/25 px-1 py-7 sm:px-6 ${metricDividerClasses[index]}`}
              >
                <dt className="font-subheading text-sm font-semibold tracking-normal text-paper/70">
                  {metric.label}
                </dt>
                <dd className="mt-4">
                  <AnimatedMetric
                    value={value}
                    prefix={prefix}
                    suffix={suffix}
                    className="font-heading text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-gold-light"
                  />
                  {metric.futureValue ? (
                    <p className="mt-3 text-sm leading-relaxed text-mist/70">
                      <span className="font-semibold text-paper">
                        Target {metric.futureValue}
                      </span>
                      {metric.futureYear ? ` by ${metric.futureYear}` : null}
                    </p>
                  ) : null}
                  {metric.futureValue ? (
                    <TargetProgress current={metric.currentValue} target={metric.futureValue} />
                  ) : null}
                </dd>
              </FadeInStaggerItem>
            );
          })}
        </dl>
      </FadeInStagger>
    </EditorialBand>
  );
}
