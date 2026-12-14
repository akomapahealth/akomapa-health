import type { ReactNode } from "react";
import Link from "next/link";
import {
  EditorialButton,
  EditorialChevron,
  type EditorialButtonVariant,
} from "@/components/shared/EditorialPrimitives";
import Image from "@/components/common/Image";
import PageIntro from "@/components/shared/PageIntro";

export type ProgramDetailCta = {
  href: string;
  label: string;
  variant?: EditorialButtonVariant;
  external?: boolean;
};

type ProgramDetailHeroProps = {
  title: string;
  titleId?: string;
  lead: string;
  image: string;
  imageAlt: string;
  ctas?: ProgramDetailCta[];
  backHref?: string;
  backLabel?: string;
  children?: ReactNode;
};

const onLight = (variant: EditorialButtonVariant = "solid"): EditorialButtonVariant =>
  variant === "outline-light" ? "outline" : variant === "light" ? "solid" : variant;

export default function ProgramDetailHero({
  title,
  titleId = "program-detail-hero-heading",
  lead,
  image,
  imageAlt,
  ctas = [],
  backHref = "/programs",
  backLabel = "Back to Programs",
  children,
}: ProgramDetailHeroProps) {
  return (
    <PageIntro
      id={titleId}
      title={title}
      lead={<p>{lead}</p>}
      actions={
        ctas.length > 0
          ? ctas.map((cta) => (
              <EditorialButton
                key={`${cta.href}-${cta.label}`}
                href={cta.href}
                variant={onLight(cta.variant)}
                external={cta.external}
              >
                {cta.label}
              </EditorialButton>
            ))
          : undefined
      }
      footer={
        <>
          {children}
          <Link
            href={backHref}
            className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-fg-muted transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:hover:text-teal-light"
          >
            <EditorialChevron className="h-4 w-4" />
            {backLabel}
          </Link>
        </>
      }
      layout="split"
      rule={false}
      className="page-intro--medium"
      media={
        <div data-motion="media" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-teal-midnight lg:aspect-[5/6]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 35%" }}
          />
        </div>
      }
    />
  );
}
