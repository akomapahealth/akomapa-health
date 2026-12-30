import FieldGallery from "./FieldGallery";
import { Fragment } from "react";
import Link from "next/link";
import { InlineArrow } from "@/components/home/_home-ui";
import Image from "@/components/common/Image";
import { BRAND } from "@/config/brand";
import { PiHouseLineLight, PiPathLight, PiStethoscopeLight, PiStudentLight } from "react-icons/pi";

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

// 1891 units long: the pulse keyframes in editorial.css are measured from this path.
const STRIP_PATH = "M0 49H291Q305 49 311 40T333 49H348L356 63L369 9L379 85L393 49H672Q683 49 690 40T711 49H727L735 63L748 9L758 85L772 49H1019Q1030 49 1037 40T1058 49H1074L1082 63L1095 9L1105 85L1119 49H1440";

const CARE_PATHWAY = [
  { label: "Screen early", href: "#screening", Icon: PiStethoscopeLight },
  { label: "Link to care", href: "#linkage", Icon: PiPathLight },
  { label: "Follow up", href: "#follow-up", Icon: PiHouseLineLight },
  { label: "Train ethical leaders", href: "#training", Icon: PiStudentLight },
] as const;

const ctaBase =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-night-deep motion-reduce:active:scale-100";

export default function HeroSlide({ content, isPrimary = false }: Props) {
  return (
    <div>
      <div className="opening-stage">
        <div className="opening-photo">
          <Image
            src={content.backgroundImage}
            alt={content.backgroundAlt}
            fill
            priority={isPrimary}
            loading={isPrimary ? "eager" : "lazy"}
            fetchPriority={isPrimary ? "high" : "auto"}
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="opening-composition">
          <div>
            <h1
              aria-label={BRAND.heroHeadline}
              className="font-heading text-paper"
            >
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

            <p className="opening-intro font-body text-paper">
              {BRAND.heroSubheadline}.
            </p>

            <div className="opening-actions flex flex-wrap items-center gap-3">
              <Link
                href={BRAND.heroPrimaryCTA.href}
                className={`${ctaBase} bg-gold text-night hover:bg-gold-light`}
              >
                {BRAND.heroPrimaryCTA.label}
                <InlineArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={BRAND.heroSecondaryCTA.href}
                className={`${ctaBase} border border-paper/60 text-paper hover:border-paper hover:bg-paper/10`}
              >
                {BRAND.heroSecondaryCTA.label}
                <InlineArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
          <FieldGallery />
        </div>
      </div>

      <div className="opening-path bg-night-deep text-paper">
        <ol
          aria-label="The Akomapa model of care"
          className="site-container mx-auto grid grid-cols-2 md:grid-cols-4"
        >
          {CARE_PATHWAY.map((step) => (
            <li key={step.href}>
              <a href={step.href} className="opening-path-step font-heading">
                <step.Icon aria-hidden="true" className="opening-path-icon" />
                {step.label}
              </a>
            </li>
          ))}
        </ol>
        {/* Gold copy of the steps, revealed only where the pulse is passing. */}
        <div aria-hidden="true" className="opening-path-pulse">
          <div className="site-container mx-auto grid grid-cols-2 md:grid-cols-4">
            {CARE_PATHWAY.map((step) => (
              <div key={step.href} className="opening-path-step font-heading">
                <step.Icon className="opening-path-icon" />
                {step.label}
              </div>
            ))}
          </div>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
        >
          <path d={STRIP_PATH} />
          <path className="pulse-trace pulse-trace--strip" d={STRIP_PATH} />
        </svg>
      </div>
    </div>
  );
}
