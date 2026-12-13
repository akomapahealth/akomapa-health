import { Fragment } from "react";
import Link from "next/link";
import { InlineArrow } from "@/components/home/_home-ui";
import Image from "@/components/common/Image";
import { BRAND } from "@/config/brand";

export type BrandSlideContent = {
  variant: "brand";
  id: "brand-intro";
  backgroundImage: string;
  backgroundAlt: string;
};

export type HeroSlideContent = BrandSlideContent;

type Props = {
  content: HeroSlideContent;
  isPrimary?: boolean;
};

// The care pathway is Akomapa's signature motif: one continuous line from
// screening to follow-up; the hollow node marks leadership training, the
// parallel track that sustains it.
const CARE_PATHWAY = [
  "Screen early",
  "Link to care",
  "Follow up",
  "Train ethical leaders",
] as const;

const ctaBase =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-night-deep motion-reduce:active:scale-100";

export default function HeroSlide({ content, isPrimary = false }: Props) {
  return (
    <div className="flex h-full w-full flex-col">
      <div className="grid flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:h-full">
          <Image
            src={content.backgroundImage}
            alt={content.backgroundAlt}
            fill
            priority={isPrimary}
            loading={isPrimary ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover object-[30%_center]"
          />
        </div>

        <div className="order-2 flex items-end bg-teal-deep px-4 py-12 sm:px-6 md:px-8 lg:order-1 lg:px-10 lg:py-16 xl:px-12 2xl:pl-[max(4rem,calc((100vw-90rem)/2+4rem))]">
          <div className="hero-entrance w-full max-w-[36rem]">
            {/* One sentence per line: care, then the leaders who carry it. */}
            <h1
              aria-label={BRAND.heroHeadline}
              className="font-heading text-display font-medium text-paper lg:text-[clamp(2.5rem,3.6vw,5rem)] xl:text-[clamp(2.75rem,4.4vw,5rem)]">
              {BRAND.heroHeadline.split(/(?<=\.) /).map((line, index) => (
                <Fragment key={line}>
                  {/* Keeps textContent (copy, snippets) spaced between lines */}
                  {index > 0 ? " " : null}
                  <span className="block" aria-hidden="true">
                    {line}
                  </span>
                </Fragment>
              ))}
            </h1>

            <p className="mt-6 font-body text-lg leading-relaxed text-paper/80">
              {BRAND.heroSubheadline}.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={BRAND.heroPrimaryCTA.href}
                className={`${ctaBase} bg-gold text-night hover:bg-gold-light`}
              >
                {BRAND.heroPrimaryCTA.label}
                <InlineArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={BRAND.heroSecondaryCTA.href}
                className={`${ctaBase} border border-paper/40 text-paper hover:border-paper hover:bg-paper/10`}
              >
                {BRAND.heroSecondaryCTA.label}
                <InlineArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/15 bg-teal-deep">
        <ol
          aria-label="The Akomapa model of care"
          className="site-container mx-auto grid grid-cols-2 gap-y-5 py-6 md:grid-cols-4"
        >
          {CARE_PATHWAY.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-3 font-body text-sm text-paper/80 md:text-[0.9375rem]"
            >
              <span
                aria-hidden
                style={{ "--step": index } as React.CSSProperties}
                className={`pathway-node h-2 w-2 shrink-0 rounded-full ${
                  index === CARE_PATHWAY.length - 1
                    ? "border border-gold-light"
                    : "bg-gold-light"
                }`}
              />
              {step}
              {index < CARE_PATHWAY.length - 1 ? (
                <span
                  aria-hidden
                  style={{ "--step": index } as React.CSSProperties}
                  className="pathway-line hidden h-px flex-1 bg-paper/30 md:mr-6 md:block"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
