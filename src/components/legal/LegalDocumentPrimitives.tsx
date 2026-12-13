import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared long-form prose helpers for Privacy and Terms.
 * Visual-only: approved legal copy stays inline in each route Content file.
 */

export const legalBodyClassName =
  "text-base sm:text-lg text-ink dark:text-mist leading-relaxed break-words";

export const legalHeadingClassName =
  "font-heading text-xl sm:text-2xl md:text-[1.85rem] lg:text-[2.1rem] font-medium leading-snug tracking-tight text-night dark:text-paper";

export const legalSubheadingClassName =
  "text-lg sm:text-xl font-semibold text-night dark:text-paper";

export const legalListClassName = cn(
  legalBodyClassName,
  "list-disc list-outside space-y-2.5 pl-6 sm:pl-7 marker:text-teal dark:marker:text-teal-light [&_strong]:text-night dark:[&_strong]:text-paper",
);

export const legalLinkClassName =
  "font-medium text-teal underline underline-offset-2 transition-colors hover:text-teal-deep hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light";

export const legalSectionClassName =
  "space-y-5 sm:space-y-6 border-t border-mist/55 py-8 first:border-t-0 first:pt-2 sm:py-10 dark:border-ink-soft/55";

export type LegalSectionRuleVariant = "teal" | "amber";

export function LegalSectionRule({
  variant,
  className,
}: {
  variant: LegalSectionRuleVariant;
  className?: string;
}) {
  const bg = variant === "teal" ? "bg-teal" : "bg-gold";

  return (
    <div
      data-legal-section-rule
      data-legal-section-rule-variant={variant}
      className={cn("mb-4 flex items-center gap-2", className)}
      aria-hidden="true"
    >
      <div className={cn("h-1 w-10 rounded-full", bg)} />
      <div className={cn("h-1 w-1.5 rounded-full", bg)} />
      <div className={cn("h-px flex-1 max-w-16 opacity-40", bg)} />
    </div>
  );
}

export function LegalSection({
  id,
  title,
  ruleVariant,
  children,
  className,
}: {
  id: string;
  title: string;
  ruleVariant: LegalSectionRuleVariant;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      data-legal-section
      aria-labelledby={headingId}
      className={cn(legalSectionClassName, "scroll-mt-28", className)}
    >
      <header className="space-y-3">
        <LegalSectionRule variant={ruleVariant} className="mb-0" />
        <h2 id={headingId} className={legalHeadingClassName}>
          {title}
        </h2>
      </header>
      <div className="space-y-4 sm:space-y-5">{children}</div>
    </section>
  );
}

export type LegalContentsItem = {
  href: `#${string}`;
  label: string;
};

export function LegalContentsNav({
  items,
  className,
}: {
  items: readonly LegalContentsItem[];
  className?: string;
}) {
  return (
    <nav
      data-legal-contents
      aria-label="On this page"
      className={cn(
        "mb-2 border-y border-mist/60 py-7 dark:border-ink-soft/60",
        className,
      )}
    >
      <p className="font-subheading text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
        On this page
      </p>
      <ol className="mt-5 grid list-none gap-x-8 gap-y-1 p-0 sm:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.href}>
            <a
              href={item.href}
              className={cn(
                "group inline-flex min-h-11 w-full items-baseline gap-3 py-1 text-sm sm:text-base",
                "text-ink transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-mist dark:hover:text-teal-light",
              )}
            >
              <span
                className="shrink-0 font-subheading text-xs font-bold tabular-nums tracking-wider text-gold-deep dark:text-gold-light"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-left leading-snug underline-offset-4 group-hover:underline">
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function LegalLastUpdated({
  date,
  className,
}: {
  date: string;
  className?: string;
}) {
  return (
    <div
      data-legal-last-updated
      className={cn(
        "mt-2 border-t border-mist pt-8 dark:border-ink-soft",
        className,
      )}
    >
      <p className="font-subheading text-sm font-semibold tracking-normal text-teal dark:text-teal-light">
        Document status
      </p>
      <p className="mt-2 text-sm text-ink/80 sm:text-base dark:text-mist/80">
        Last updated: {date}
      </p>
    </div>
  );
}

export function LegalProseArticle({
  children,
  labelledBy,
  className,
}: {
  children: ReactNode;
  labelledBy: string;
  className?: string;
}) {
  return (
    <article
      data-legal-prose-article
      aria-labelledby={labelledBy}
      className={cn("space-y-0", className)}
    >
      {children}
    </article>
  );
}
