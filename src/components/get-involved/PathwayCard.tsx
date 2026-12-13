"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  GraduationCap,
  Handshake,
  Heart,
  Stethoscope,
  User,
  type LucideIcon,
} from "lucide-react";
import OpenIntakeCta from "@/components/intake/OpenIntakeCta";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  User,
  GraduationCap,
  Stethoscope,
  FlaskConical,
  Handshake,
  Heart,
};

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
  icon,
  title,
  description,
  audience,
  ctaLabel,
  ctaHref,
  external = false,
  opensImmersionInterest = false,
  featured = false,
}: PathwayCardProps) {
  const Icon = iconMap[icon];

  const ctaClassName =
    "mt-6 inline-flex min-h-11 items-center font-subheading text-sm font-semibold tracking-normal text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col border-t-2 pt-6",
        featured
          ? "border-gold md:col-span-1"
          : "border-teal/40 dark:border-teal-light/40",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-teal/30 text-teal dark:border-teal-light/35 dark:text-teal-light"
        >
          {Icon ? <Icon className="h-5 w-5" /> : null}
        </span>
        {featured ? (
          <span className="inline-flex min-h-8 items-center border border-gold/50 px-3 py-1 font-subheading text-xs font-semibold tracking-normal text-gold-deep dark:text-gold-light">
            Primary pathway
          </span>
        ) : null}
      </div>

      <h3 className="mt-5 font-heading text-xl font-medium text-night dark:text-paper">
        {title}
      </h3>

      <p className="mt-3 text-base leading-relaxed text-ink/80 dark:text-mist/75">
        {description}
      </p>

      <p className="mt-4 border-l-2 border-night/15 pl-3 text-sm leading-relaxed text-ink/70 dark:border-paper/20 dark:text-mist/65">
        <span className="font-semibold text-night dark:text-paper">
          For:
        </span>{" "}
        {audience}
      </p>

      <div className="mt-auto">
        {id === "student-leader" || opensImmersionInterest ? (
          <OpenIntakeCta
            request={{
              formType: "get_involved",
              pathway: "student_leadership",
              contextId: "student-leader",
            }}
            appearance="text-link"
            className="mt-6"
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
            appearance="text-link"
            className="mt-6"
          >
            {ctaLabel}
          </OpenIntakeCta>
        ) : external && ctaHref ? (
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaClassName}
          >
            {ctaLabel}
            <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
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
