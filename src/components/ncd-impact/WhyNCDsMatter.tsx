"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  FadeIn,
  FadeInStagger,
  FadeInStaggerItem,
} from "@/components/animations";
import { AnimatedMetric } from "@/components/motion/AnimatedMetric";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { MOTION_EASE } from "@/lib/motion/tokens";
import { whyNCDsMatterContent } from "@/data/ncd-impact";

const metricDividerClasses = [
  "",
  "border-t sm:border-l sm:border-t-0",
  "border-t sm:border-l",
] as const;

export default function WhyNCDsMatter() {
  const barChartRef = useRef<HTMLDivElement>(null);
  const barChartInView = useInView(barChartRef, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();

  return (
    <EditorialBand
      tone="cream"
      marker="01"
      id="why-ncds-matter"
      aria-labelledby="why-ncds-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialEyebrow>{whyNCDsMatterContent.eyebrow}</EditorialEyebrow>
          <p className="mt-3 font-subheading text-sm font-semibold tracking-normal text-teal-deep/70 dark:text-teal-light/80">
            External evidence
          </p>
          <EditorialHeading id="why-ncds-heading" className="mt-4">
            {whyNCDsMatterContent.heading}
          </EditorialHeading>
          <EditorialLead className="mt-5">
            {whyNCDsMatterContent.description}
          </EditorialLead>
        </div>
      </FadeIn>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <FadeInStagger staggerDelay={0.08}>
          <dl
            data-ncd-external-burden-stats
            className="grid border-y border-night/15 sm:grid-cols-1 dark:border-paper/20"
          >
            {whyNCDsMatterContent.globalStats.map((stat, index) => (
              <FadeInStaggerItem key={stat.id} direction="up">
                <div
                  className={`flex min-h-32 flex-col justify-between border-night/15 px-1 py-6 sm:px-5 dark:border-paper/20 ${metricDividerClasses[index] ?? "border-t"}`}
                >
                  <dt className="font-subheading text-sm font-semibold tracking-normal text-ink/70 dark:text-mist/70">
                    {stat.label}
                  </dt>
                  <dd className="mt-4">
                    <AnimatedMetric
                      value={stat.value}
                      suffix={stat.suffix}
                      className="font-heading text-3xl font-medium tracking-tight text-teal sm:text-4xl dark:text-teal-light"
                      durationMs={2000}
                    />
                  </dd>
                </div>
              </FadeInStaggerItem>
            ))}
          </dl>
        </FadeInStagger>

        <FadeIn direction="up" delay={0.1}>
          <div
            ref={barChartRef}
            data-ncd-burden-chart
            className="border-y border-night/15 py-6 dark:border-paper/20"
          >
            <h3 className="font-subheading text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
              {whyNCDsMatterContent.barChart.title}
            </h3>
            <ul className="mt-6 space-y-4">
              {whyNCDsMatterContent.barChart.items.map((bar, index) => {
                const width = `${bar.percentage}%`;
                const showFinal = Boolean(reducedMotion) || barChartInView;

                return (
                  <li key={bar.label}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-medium text-night dark:text-paper">
                        {bar.label}
                      </span>
                      <span className="tabular-nums text-ink/70 dark:text-mist/70">
                        {bar.percentage}%
                      </span>
                    </div>
                    <div
                      className="h-2.5 w-full overflow-hidden border border-night/10 bg-mist/40 dark:border-paper/15 dark:bg-white/10"
                      role="img"
                      aria-label={`${bar.label}: ${bar.percentage}% of global NCD deaths`}
                    >
                      <motion.div
                        className="h-full"
                        style={{
                          backgroundColor: bar.color,
                          // Hatch via repeating linear gradient overlay for non-color cue
                          backgroundImage:
                            "repeating-linear-gradient(135deg, transparent, transparent 3px, rgba(255,255,255,0.18) 3px, rgba(255,255,255,0.18) 5px)",
                        }}
                        initial={false}
                        animate={{ width: showFinal ? width : "0%" }}
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.8,
                                delay: index * 0.12,
                                ease: MOTION_EASE,
                              }
                        }
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </FadeIn>
      </div>

      <FadeIn direction="up" delay={0.2}>
        <p
          data-ncd-external-source
          className="mt-10 text-sm text-ink/70 dark:text-mist/70"
        >
          Source:{" "}
          <a
            href={whyNCDsMatterContent.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold text-teal underline underline-offset-2 transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light"
          >
            {whyNCDsMatterContent.source.label}
          </a>
        </p>
      </FadeIn>
    </EditorialBand>
  );
}
