"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  FadeIn,
  FadeInStagger,
  FadeInStaggerItem,
} from "@/components/animations";
import {
  EditorialBand,
  EditorialEyebrow,
  EditorialHeading,
  EditorialLead,
  EditorialArrowLink,
} from "@/components/shared/EditorialPrimitives";
import { mapLocations } from "@/data/impact";
import type { MapLocation } from "@/lib/types";
import { cn } from "@/lib/utils";

type LocationTypeMeta = {
  label: string;
  /** Shape cue so type is not color-alone (matches map markers). */
  shape: "circle-filled" | "square-filled" | "circle-outline";
  shapeClass: string;
  badge: string;
};

const typeMeta: Record<MapLocation["type"], LocationTypeMeta> = {
  "active-hub": {
    label: "Active hub",
    shape: "circle-filled",
    shapeClass: "rounded-full bg-teal border-2 border-teal",
    badge:
      "border border-teal/40 text-teal dark:border-teal-light/50 dark:text-teal-light",
  },
  "planned-hub": {
    label: "Planned hub",
    shape: "square-filled",
    shapeClass: "rounded-sm bg-gold border-2 border-gold",
    badge:
      "border border-gold-deep/40 text-[#8a6b12] dark:border-gold-light/50 dark:text-gold-light",
  },
  partner: {
    label: "Partner",
    shape: "circle-outline",
    shapeClass: "rounded-full bg-transparent border-2 border-teal-deep dark:border-paper",
    badge:
      "border border-teal-deep/35 text-teal-deep dark:border-paper/40 dark:text-paper",
  },
};

function MapCanvasPlaceholder() {
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-teal-wash text-sm text-teal-deep/70 dark:bg-night dark:text-mist/70"
      aria-hidden="true"
    >
      Loading map…
    </div>
  );
}

const ImpactMapCanvas = dynamic(() => import("./ImpactMapCanvas"), {
  ssr: false,
  loading: () => <MapCanvasPlaceholder />,
});

export default function ImpactMap() {
  return (
    <EditorialBand
      tone="cream"
      marker="03"
      id="impact-map"
      aria-labelledby="impact-map-heading"
    >
      <FadeIn>
        <div className="max-w-3xl">
          <EditorialEyebrow>Global Footprint</EditorialEyebrow>
          <EditorialHeading id="impact-map-heading" className="mt-4">
            A growing network of hubs
          </EditorialHeading>
          <EditorialLead className="mt-5">
            Akomapa&apos;s Community Learning &amp; Care Hubs and partner
            institutions span West Africa and North America — with more sites on
            the way.
          </EditorialLead>
        </div>
      </FadeIn>

      <FadeIn direction="up" delay={0.05}>
        <div
          data-testid="impact-map-panel"
          className="relative mx-auto mt-12 aspect-[1000/386] w-full max-w-5xl overflow-hidden rounded-md border border-night/15 bg-teal-wash dark:border-paper/20 dark:bg-night max-sm:aspect-[4/3] max-sm:min-h-[16rem]"
        >
          <ImpactMapCanvas />
        </div>
        <p className="mx-auto mt-2 max-w-5xl text-right text-[11px] leading-snug text-ink/55 dark:text-mist/55">
          Map tiles © Esri
        </p>
      </FadeIn>

      <FadeIn direction="up" delay={0.1}>
        <ul
          data-impact-map-legend
          className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-3"
        >
          {(
            Object.entries(typeMeta) as [MapLocation["type"], LocationTypeMeta][]
          ).map(([type, meta]) => (
            <li
              key={type}
              className="flex items-center gap-2 text-sm text-ink/80 dark:text-mist/80"
            >
              <span
                aria-hidden="true"
                data-legend-shape={meta.shape}
                className={cn("inline-flex h-3.5 w-3.5 shrink-0", meta.shapeClass)}
              />
              <span>{meta.label}</span>
            </li>
          ))}
        </ul>
      </FadeIn>

      <FadeInStagger
        className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-0 border-y border-night/15 sm:grid-cols-2 lg:grid-cols-3 dark:border-paper/20"
        staggerDelay={0.08}
      >
        {mapLocations.map((location, index) => {
          const meta = typeMeta[location.type];
          const divider =
            index === 0
              ? ""
              : index === 1
                ? "border-t sm:border-l sm:border-t-0"
                : index === 2
                  ? "border-t lg:border-l lg:border-t-0"
                  : "border-t sm:border-l lg:border-l";

          return (
            <FadeInStaggerItem key={location.id} direction="up">
              <article
                data-impact-map-location={location.id}
                className={cn(
                  "flex h-full flex-col justify-between border-night/15 px-1 py-7 sm:px-6 dark:border-paper/20",
                  divider,
                )}
              >
                <div>
                  <p className="inline-flex items-center gap-2 font-subheading text-sm font-semibold tracking-normal text-ink/70 dark:text-mist/70">
                    <span
                      aria-hidden="true"
                      className={cn("inline-flex h-3 w-3", meta.shapeClass)}
                    />
                    <span className={cn("px-0 py-0", meta.badge)}>
                      {meta.label}
                    </span>
                  </p>
                  <h3 className="mt-3 font-heading text-lg font-medium text-night dark:text-paper">
                    {location.href ? (
                      <Link
                        href={location.href}
                        className="inline-flex min-h-11 items-center transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:hover:text-teal-light"
                      >
                        {location.name}
                      </Link>
                    ) : (
                      location.name
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75 dark:text-mist/75">
                    {location.description}
                  </p>
                </div>
                {location.href ? (
                  <EditorialArrowLink href={location.href} className="mt-5">
                    View hub
                  </EditorialArrowLink>
                ) : null}
              </article>
            </FadeInStaggerItem>
          );
        })}
      </FadeInStagger>
    </EditorialBand>
  );
}
