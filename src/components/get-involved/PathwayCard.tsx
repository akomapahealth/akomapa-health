"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";

export interface PathwayCardProps {
  id: string;
  icon: string;
  title: string;
  description: string;
  audience: string;
  ctaLabel: string;
  ctaHref?: string;
  external?: boolean;
  opensImmersionInterest?: boolean;
  accent: string;
  featured?: boolean;
}

export default function PathwayCard({
  id,
  title,
  description,
  audience,
  ctaLabel,
  ctaHref,
  external = false,
  opensImmersionInterest = false,
  featured = false,
}: PathwayCardProps) {
  const ctaClassName =
    "inline-flex min-h-12 items-center rounded-full border border-fg/25 px-6 py-2 text-sm font-semibold text-fg transition-colors hover:border-teal-deep hover:bg-teal-deep hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:hover:border-teal-light dark:hover:bg-teal-light dark:hover:text-night";

  return (
    <article
      data-pathway={id}
      className="group grid gap-4 border-b border-hairline py-9 md:grid-cols-12 md:gap-8 md:py-11"
    >
      <div className="md:col-span-5">
        <h3 className="font-heading text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.04] tracking-[-0.032em] text-fg">
          {title}
        </h3>
        {featured ? (
          <span className="mt-4 inline-flex min-h-8 items-center gap-2 rounded-full bg-gold/15 px-3 text-xs font-semibold text-gold-deep dark:text-gold-light">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
            Primary pathway
          </span>
        ) : null}
      </div>
      <div className="md:col-span-4">
        <p className="max-w-[52ch] text-base leading-relaxed text-fg-muted md:text-lg">{description}</p>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          <span className="font-semibold text-fg">For:</span> {audience}
        </p>
      </div>

      <div className="md:col-span-3 md:justify-self-end [&_a]:whitespace-nowrap [&_button]:whitespace-nowrap">
        {id === "student-leader" || opensImmersionInterest ? (
          <OpenIntakeCta
            request={{
              formType: "get_involved",
              pathway: "student_leadership",
              contextId: "student-leader",
            }}
            variant="outline"
            className="rounded-full px-6"
          >
            {ctaLabel}
          </OpenIntakeCta>
        ) : id === "faculty-mentor" ? (
          <OpenIntakeCta
            request={{
              formType: "get_involved",
              pathway: "faculty_mentorship",
              contextId: "faculty-mentor",
            }}
            variant="outline"
            className="rounded-full px-6"
          >
            {ctaLabel}
          </OpenIntakeCta>
        ) : external && ctaHref ? (
          <a
            href={ctaHref}
            target="_blank"
            title="Opens in a new tab"
            rel="noopener noreferrer"
            className={ctaClassName}
          >
            {ctaLabel}
          </a>
        ) : ctaHref ? (
          <Link href={ctaHref} className={ctaClassName}>
            {ctaLabel}
            <ArrowRight
              className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
