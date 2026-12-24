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
    badge: "text-teal-deep dark:text-teal-light",
  },
  "planned-hub": {
    label: "Projected hub",
    shape: "square-filled",
    shapeClass: "rounded-[2px] bg-gold border-2 border-gold",
    badge: "text-gold-deep dark:text-gold-light",
  },
  partner: {
    label: "Partner",
    shape: "circle-outline",
    shapeClass: "rounded-full bg-transparent border-2 border-teal-deep dark:border-paper",
    badge: "text-teal-deep dark:text-paper",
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
          <EditorialHeading id="impact-map-heading">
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
          className="relative mt-12 aspect-[1000/386] w-full overflow-hidden rounded-[1.75rem] border border-hairline bg-teal-wash dark:border-paper/20 dark:bg-night max-sm:aspect-[4/3] max-sm:min-h-[16rem]"
        >
          <ImpactMapCanvas />
        </div>
        <p className="mt-2 text-right text-[11px] leading-snug text-fg-muted">
          Map tiles © Esri
        </p>
      </FadeIn>

      <FadeIn direction="up" delay={0.1}>
        <ul
          data-impact-map-legend
          className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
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
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        staggerDelay={0.08}
      >
        {mapLocations.map((location) => {
          const meta = typeMeta[location.type];
          return (
            <FadeInStaggerItem key={location.id} direction="up" className="h-full">
              <article
                data-impact-map-location={location.id}
                className="flex h-full flex-col justify-between rounded-[1.5rem] border border-hairline bg-canvas p-7"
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
                  <h3 className="mt-5 font-heading text-xl font-medium tracking-[-0.02em] text-fg md:text-2xl">
                    {location.href ? (
                      <Link
                        href={location.href}
                        className="inline-flex min-h-11 items-center transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:hover:text-teal-light"
                      >
                        {location.name}
                      </Link>
                    ) : (
                      location.name
                    )}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-fg-muted">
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
