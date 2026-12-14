import type { ComponentType, ReactNode, SVGProps } from "react";
import Image from "@/components/common/Image";
import Breadcrumb from "@/components/layout/Breadcrumb";
import HalftoneField from "@/components/shared/HalftoneField";
import type { PageIntroImage } from "@/components/shared/PageIntro";
import { cn } from "@/lib/utils";

/**
 * Evidence pages. The title and the lead sit in ivory notches cut out of a live
 * halftone field, so the data reads as signal rather than a photo caption.
 */
export function HalftoneHero({
  id,
  title,
  lead,
  actions,
  footer,
  palette = "teal",
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  /** teal: gold signal on deep teal. paper: teal signal on pale paper. */
  palette?: "teal" | "paper";
}) {
  return (
    <section aria-labelledby={id} data-page-intro className="page-intro bg-canvas text-fg">
      <div className="site-container mx-auto px-4">
        <Breadcrumb />
        <div className={cn("halftone-stage mt-4 mb-16 md:mb-24", `halftone-stage--${palette}`)}>
          <div className="halftone-title">
            <h1 id={id} data-motion="lines" className="page-intro-title font-heading">
              {title}
            </h1>
          </div>
          <div className="halftone-canvas">
            <HalftoneField />
          </div>
          <div className="halftone-lead">
            {lead ? <div className="page-intro-lead">{lead}</div> : null}
            {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
            {footer ? <div className="mt-8">{footer}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export type CoverFeature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  value: ReactNode;
  label: string;
};

/**
 * Programme pages. A full-bleed photograph carries the headline, and a row of
 * pictogram cards under it holds the facts a visitor checks before applying.
 */
export function CoverHero({
  id,
  title,
  lead,
  actions,
  image,
  features,
  featuresLabel,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  image: PageIntroImage;
  features?: readonly CoverFeature[];
  featuresLabel?: string;
}) {
  return (
    <section aria-labelledby={id} data-page-intro className="page-intro bg-canvas text-fg">
      <div className="site-container mx-auto px-4">
        <Breadcrumb />
      </div>
      <div className="px-2 sm:px-3">
        <div className="relative isolate flex min-h-[36rem] items-end overflow-clip rounded-[2rem] bg-teal-midnight text-paper md:min-h-[42rem] lg:min-h-[82svh]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: image.position ?? "50% 45%" }}
          />
          <div aria-hidden="true" className="cover-hero-scrim absolute inset-0 -z-10" />
          <div className="site-container mx-auto w-full px-4 pt-40 pb-10 sm:px-8 lg:pb-16">
            <h1 id={id} data-motion="lines" className="page-intro-title max-w-[14ch] font-heading !text-paper">
              {title}
            </h1>
            {lead ? <div className="mt-6 max-w-[46ch] text-lg leading-relaxed text-paper/85 md:text-xl">{lead}</div> : null}
            {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
          </div>
        </div>
      </div>
      {features?.length ? (
        <div className="site-container mx-auto px-4 pt-6 pb-16 md:pb-24">
          <dl aria-label={featuresLabel} data-motion="stagger" className={cn("grid gap-3 sm:grid-cols-2", features.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {features.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                data-motion-item
                className="flex min-h-44 flex-col justify-between rounded-[1.5rem] bg-surface-alt p-6 md:p-7"
              >
                <Icon aria-hidden="true" className="h-8 w-8 text-teal-deep dark:text-teal-light" strokeWidth={1.25} />
                <div className="mt-10 flex flex-col-reverse gap-1">
                  <dt className="text-sm text-fg-muted">{label}</dt>
                  <dd className="font-heading text-2xl font-medium tracking-[-0.025em] text-fg md:text-[1.75rem]">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <div className="pb-16 md:pb-24" />
      )}
    </section>
  );
}

/** A pictogram set inline with display text, the size of a capital letter. */
export function Glyph({ icon: Icon, label }: { icon: ComponentType<SVGProps<SVGSVGElement>>; label?: string }) {
  return (
    <span className="glyph" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Icon aria-hidden="true" strokeWidth={1.5} />
    </span>
  );
}

/**
 * Values pages. One sentence of display type with pictograms set into it,
 * on a dark inset panel, then a wide photograph under it.
 */
export function StatementHero({
  id,
  statement,
  lead,
  actions,
  footer,
  image,
  tone = "dark",
}: {
  id: string;
  tone?: "dark" | "light";
  /** The h1: one display sentence, pictograms allowed. The breadcrumb names the page. */
  statement: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  image?: PageIntroImage;
}) {
  return (
    <section aria-labelledby={id} data-page-intro className="page-intro bg-canvas text-fg">
      <div className="site-container mx-auto px-4">
        <Breadcrumb />
      </div>
      <div className="px-2 sm:px-3">
        <div className={cn("statement-panel overflow-clip rounded-[2rem]", `statement-panel--${tone}`)}>
          <div className="site-container mx-auto px-4 pt-14 pb-12 sm:px-8 md:pt-20 lg:pb-16">
            <h1 id={id} data-motion="words" className="statement-text font-heading">
              {statement}
            </h1>
            <div className="mt-12 grid gap-10 statement-rule border-t pt-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                {lead ? <div className="max-w-[48ch] text-lg leading-relaxed statement-lead">{lead}</div> : null}
                {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
              </div>
              {footer ? <div className="lg:col-span-6 lg:col-start-7">{footer}</div> : null}
            </div>
          </div>
          {image ? (
            <div data-motion="media" className="relative aspect-[16/9] md:aspect-[21/8]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: image.position ?? "50% 45%" }}
              />
            </div>
          ) : null}
        </div>
      </div>
      <div className="pb-16 md:pb-24" />
    </section>
  );
}
