import NextImage from "next/image";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations";
import { partnerCategoryMeta } from "@/data/partnerships";
import type { Partner } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PartnerCategorySectionProps {
  category: Partner["category"];
  partners: Partner[];
  index: number;
}

function PartnerRow({ partner }: { partner: Partner }) {
  return (
    <article className="grid gap-5 border-t border-hairline py-7 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8 lg:py-8">
      {partner.logo ? (
        <div className="flex h-24 w-36 items-center justify-center rounded-2xl border border-hairline bg-white p-4">
          <div className="relative h-full w-full">
            <NextImage src={partner.logo} alt={`${partner.name} logo`} fill sizes="144px" className="object-contain" />
          </div>
        </div>
      ) : (
        <div aria-hidden="true" className="hidden sm:block" />
      )}
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
        <div>
          <h3 className="font-heading text-[1.6rem] font-medium leading-tight tracking-[-0.025em] text-fg">
            {partner.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-teal-deep dark:text-teal-light">{partner.country}</p>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-fg-muted">{partner.description}</p>
        </div>
        {partner.website ? (
          <a
            href={partner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 w-fit items-center gap-2 self-start rounded-full border border-fg/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-teal-deep hover:bg-teal-deep hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Visit Website
            <span className="sr-only"> for {partner.name} (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

/** One category of partners: sticky title on the left, a ruled list of partners on the right. */
export default function PartnerCategorySection({ category, partners, index }: PartnerCategorySectionProps) {
  const meta = partnerCategoryMeta[category];

  return (
    <section
      id={`partners-${category}`}
      aria-labelledby={`partners-${category}-heading`}
      className={cn("scroll-mt-20 bg-canvas text-fg", index === 0 && "pt-8")}
    >
      <div className="site-container mx-auto px-4">
        <div className="grid gap-8 border-t border-hairline py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2
              id={`partners-${category}-heading`}
              data-motion="lines"
              className="section-title font-heading text-[clamp(2rem,3.4vw,3.1rem)]"
            >
              {meta.heading}
            </h2>
            <p className="mt-4 max-w-[40ch] leading-relaxed text-fg-muted">{meta.description}</p>
          </div>
          <FadeInStagger className="lg:col-span-8" staggerDelay={0.06}>
            {partners.map((partner) => (
              <FadeInStaggerItem key={partner.id}>
                <PartnerRow partner={partner} />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </div>
    </section>
  );
}
