import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Image from "@/components/common/Image";
import { cn } from "@/lib/utils";
import PulseRule from "@/components/shared/PulseRule";

export { PulseRule };

export type PageIntroImage = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 40%". */
  position?: string;
};

/**
 * Interior page opening, shared by every public route below the homepage:
 * display headline, the heartbeat rule, a short lead with actions, then an inset photograph
 * (or custom media). `split` puts the media beside the copy on wide screens.
 */
export default function PageIntro({
  id,
  title,
  lead,
  actions,
  image,
  media,
  footer,
  layout = "stacked",
  breadcrumb = true,
  rule = true,
  className,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  image?: PageIntroImage;
  media?: ReactNode;
  /** Extra content under the lead, inside the copy column (facts, filters). */
  footer?: ReactNode;
  layout?: "stacked" | "split";
  breadcrumb?: boolean;
  /** The heartbeat rule under the title. Off where the page has its own visual. */
  rule?: boolean;
  className?: string;
}) {
  const split = layout === "split";
  const copy = (
    <>
      <h1 id={id} data-motion="lines" className={cn("page-intro-title font-heading", split && "page-intro-title--split")}>
        {title}
      </h1>
      {rule ? <PulseRule className="mt-8 md:mt-10" /> : null}
      {lead || actions || footer ? (
        <div className={cn("mt-6 grid gap-8 md:mt-8", !split && "lg:grid-cols-12")}>
          <div className={cn(!split && "lg:col-span-7 lg:col-start-6")}>
            {lead ? <div className="page-intro-lead">{lead}</div> : null}
            {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
            {footer ? <div className="mt-10">{footer}</div> : null}
          </div>
        </div>
      ) : null}
    </>
  );

  return (
    <section aria-labelledby={id} data-page-intro className={cn("page-intro bg-canvas text-fg", className)}>
      <div className="site-container mx-auto px-4">
        {breadcrumb ? <Breadcrumb /> : null}
        {split ? (
          <div className="grid gap-12 pt-6 pb-16 md:pt-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24">
            <div className="lg:col-span-6">{copy}</div>
            <div className="lg:col-span-6">{media}</div>
          </div>
        ) : (
          <div className="pt-6 pb-12 md:pt-10 md:pb-16">{copy}</div>
        )}
      </div>
      {!split && (image || media) ? (
        <div className="site-container mx-auto px-4 pb-16 md:pb-24">
          {media ?? (
            <div data-motion="media" className="page-intro-frame">
              <Image
                src={image!.src}
                alt={image!.alt}
                fill
                priority
                sizes="(min-width: 1440px) 1380px, 100vw"
                className="object-cover"
                style={{ objectPosition: image!.position ?? "50% 45%" }}
              />
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}

/** A quiet row of facts under the lead: value over label, split by hairlines. */
export function IntroFacts({
  items,
  ...props
}: { items: readonly { value: ReactNode; label: string }[] } & Omit<ComponentPropsWithoutRef<"dl">, "children">) {
  return (
    <dl {...props} className="grid grid-cols-2 border-y border-hairline sm:flex sm:flex-wrap sm:border-b-0">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse gap-1 border-b border-hairline py-4 pr-8 sm:border-b-0 sm:pr-10">
          <dt className="text-sm text-fg-muted">{item.label}</dt>
          <dd className="font-heading text-[1.75rem] font-medium leading-none tracking-[-0.03em] text-fg">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
