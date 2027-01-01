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
import { futureVision } from "@/data/impact";
import { parseMetricDisplayValue } from "@/lib/impact/parseMetricValue";

const metricDividerClasses = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t lg:border-l lg:border-t-0",
  "border-t sm:border-l lg:border-l",
  "border-t lg:border-l",
] as const;

export default function FutureVisionSection() {
  return (
    <EditorialBand
      tone="teal"
      marker="05"
      id="future-vision"
      aria-labelledby="future-vision-heading"
      className="bg-teal-deep"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="future-vision-heading" className="text-paper">
            Where we are headed
          </EditorialHeading>
          <p className="mt-2 font-subheading text-sm font-semibold tracking-normal text-paper/65">
            By 2028 — not yet achieved
          </p>
          <EditorialLead className="mt-5 text-paper/85 dark:text-paper/85">
            Our current progress is only the beginning. These are the goals we
            are building toward as Akomapa scales its network of ethical leaders
            and community health hubs.
          </EditorialLead>
        </div>
      </FadeIn>

      <FadeInStagger className="mt-12" staggerDelay={0.08}>
        <dl
          data-future-vision-targets
          className="grid border-y border-paper/25 sm:grid-cols-2 lg:grid-cols-3"
        >
          {futureVision.map((target, index) => {
            const { value, prefix, suffix } = parseMetricDisplayValue(
              target.value,
            );

            return (
              <FadeInStaggerItem
                key={target.id}
                direction="up"
                className={`flex min-h-44 flex-col justify-between border-paper/25 px-1 py-7 sm:px-6 ${metricDividerClasses[index]}`}
              >
                <dt className="font-subheading text-sm font-semibold tracking-normal text-paper/70">
                  {target.label}
                </dt>
                <dd className="mt-4">
                  <p className="font-subheading text-xs font-semibold tracking-normal text-gold-light/90">
                    Target by 2028
                  </p>
                  <AnimatedMetric
                    value={value}
                    prefix={prefix}
                    suffix={suffix}
                    className="mt-2 font-heading text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-gold-light"
                  />
                  {target.currentValue ? (
                    <p className="mt-3 text-sm leading-relaxed text-paper/70">
                      <span className="font-semibold text-paper">
                        Today: {target.currentValue}
                      </span>
                      {target.projectedValue ? (
                        <span className="ml-3 inline-flex rounded-full border border-gold-light/60 px-2.5 py-0.5 text-xs font-semibold text-gold-light">
                          Projected: {target.projectedValue} more
                        </span>
                      ) : null}
                    </p>
                  ) : null}
                  {target.currentValue ? (
                    <TargetProgress current={target.currentValue} target={target.value} />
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
