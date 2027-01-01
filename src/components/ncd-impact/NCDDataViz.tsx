"use client";

import { useState } from "react";
import { PublicationFilterChip } from "@/components/publication";
import { FadeIn } from "@/components/animations";
import {
  EditorialBand,
  EditorialHeading,
  EditorialLead,
} from "@/components/shared/EditorialPrimitives";
import { ncdDataVizContent } from "@/data/ncd-impact";

function ComparisonRow({
  label,
  ghana,
  global,
  unit,
  maxValue,
}: {
  label: string;
  ghana: number;
  global: number;
  unit: string;
  maxValue: number;
}) {
  const ghanaWidth = `${(ghana / maxValue) * 100}%`;
  const globalWidth = `${(global / maxValue) * 100}%`;

  return (
    <div className="border-b border-night/15 py-7 last:border-b-0 dark:border-paper/20">
      <h3 className="font-heading text-base font-medium text-night dark:text-paper md:text-lg">
        {label}
      </h3>

      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-2 font-medium text-teal dark:text-teal-light">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full bg-teal dark:bg-teal-light"
              />
              Ghana
            </span>
            <span className="tabular-nums text-ink/70 dark:text-mist/70">
              {ghana}
              {unit}
            </span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden border border-night/10 bg-mist/40 dark:border-paper/15 dark:bg-white/10"
            role="img"
            aria-label={`Ghana: ${ghana}${unit}`}
          >
            <div
              className="comparison-bar h-full bg-teal dark:bg-teal-light"
              style={{
                width: ghanaWidth,
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(255,255,255,0.22) 4px, rgba(255,255,255,0.22) 6px)",
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-2 font-medium text-gold-deep dark:text-gold-light">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-sm bg-gold"
              />
              Global
            </span>
            <span className="tabular-nums text-ink/70 dark:text-mist/70">
              {global}
              {unit}
            </span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden border border-night/10 bg-mist/40 dark:border-paper/15 dark:bg-white/10"
            role="img"
            aria-label={`Global: ${global}${unit}`}
          >
            <div
              className="comparison-bar h-full bg-gold"
              style={{
                width: globalWidth,
                backgroundImage:
                  "repeating-linear-gradient(135deg, transparent, transparent 3px, rgba(6,29,35,0.18) 3px, rgba(6,29,35,0.18) 5px)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NCDDataViz() {
  const [table, setTable] = useState(false);
  return (
    <EditorialBand
      tone="white"
      marker="04"
      id="ncd-data-viz"
      aria-labelledby="ncd-data-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialHeading id="ncd-data-heading">
            {ncdDataVizContent.heading}
          </EditorialHeading>
          <p className="mt-2 font-subheading text-sm font-semibold tracking-normal text-fg-muted">
            External evidence
          </p>
          <EditorialLead className="mt-5">
            {ncdDataVizContent.description}
          </EditorialLead>
        </div>
      </FadeIn>

      <div
        role="group"
        aria-label="Comparison format"
        className="mt-8 flex gap-3"
      >
        <PublicationFilterChip
          label="Chart"
          selected={!table}
          onClick={() => setTable(false)}
        />
        <PublicationFilterChip
          label="Table"
          selected={table}
          onClick={() => setTable(true)}
        />
      </div>

      <div data-ncd-comparison-viz className="mt-8 border-t border-hairline">
        {table ? (
          <table className="w-full text-left text-sm tabular-nums sm:text-base">
            <caption className="sr-only">{ncdDataVizContent.heading}</caption>
            <thead>
              <tr>
                <th scope="col" className="py-5">
                  Measure
                </th>
                <th scope="col" className="px-2 text-right">
                  Ghana
                </th>
                <th scope="col" className="text-right">
                  Global
                </th>
              </tr>
            </thead>
            <tbody>
              {ncdDataVizContent.comparisons.map(
                ({ label, ghana, global, unit }) => (
                  <tr key={label} className="border-t border-hairline">
                    <th scope="row" className="py-5 font-medium">
                      {label}
                    </th>
                    <td className="px-2 text-right">
                      {ghana}
                      {unit}
                    </td>
                    <td className="text-right">
                      {global}
                      {unit}
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        ) : (
          <div className="grid gap-x-16 lg:grid-cols-2">
            {ncdDataVizContent.comparisons.map((comparison) => (
              <ComparisonRow key={comparison.label} {...comparison} />
            ))}
          </div>
        )}
      </div>

      <FadeIn direction="up" delay={0.15}>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ul
            data-ncd-comparison-legend
            className={
              table
                ? "hidden"
                : "flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/75 dark:text-mist/75"
            }
          >
            <li className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full bg-teal"
              />
              Ghana (solid + horizontal hatch)
            </li>
            <li className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-sm bg-gold"
              />
              Global (square + diagonal hatch)
            </li>
          </ul>
          <p
            data-ncd-comparison-source
            className="text-sm text-ink/70 dark:text-mist/70"
          >
            Source:{" "}
            <a
              href={ncdDataVizContent.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-teal underline underline-offset-2 transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light"
            >
              {ncdDataVizContent.source.label}
            </a>
          </p>
        </div>
      </FadeIn>
    </EditorialBand>
  );
}
