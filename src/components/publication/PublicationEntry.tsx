import Link from "next/link";
import type { ReactNode } from "react";
import Image from "@/components/common/Image";
import { EditorialArrow } from "@/components/shared/EditorialPrimitives";
import { cn } from "@/lib/utils";
import { PublicationMeta, type PublicationMetaItem } from "./PublicationMeta";

type PublicationEntryProps = {
  href: string;
  title: string;
  description?: string;
  meta?: PublicationMetaItem[];
  image?: string;
  imageAlt?: string;
  ctaLabel: string;
  eyebrow?: ReactNode;
  className?: string;
  external?: boolean;
};

/**
 * Border-led scannable publication row — not a marketing card.
 * Full title and metadata remain visible (no essential line clamps).
 */
export function PublicationEntry({
  href,
  title,
  description,
  meta,
  image,
  imageAlt,
  ctaLabel,
  eyebrow,
  className,
  external = false,
}: PublicationEntryProps) {
  const content = (
    <article
      data-publication-entry
      className={cn(
        "group flex h-full flex-col gap-5 border-t-2 border-teal-deep bg-transparent py-6 transition-colors",
        "hover:bg-white/60 dark:border-teal-light dark:hover:bg-night/60",
        "sm:flex-row sm:gap-8",
        className,
      )}
    >
      {image ? (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-clip rounded-xl sm:aspect-[4/3] sm:w-44 md:w-52">
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            sizes="(min-width: 640px) 208px, 100vw"
            className={
              image.startsWith("/static/research/") ||
              image.startsWith("/static/nkwapa/")
                ? "object-contain p-2"
                : "object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-within:scale-[1.03]"
            }
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-heading text-xl font-medium leading-snug tracking-tight text-night dark:text-paper md:text-[1.35rem]">
          {title}
        </h3>

        {eyebrow ? (
          <p className="mt-2 text-sm text-fg-muted">{eyebrow}</p>
        ) : null}

        {meta && meta.length > 0 ? (
          <PublicationMeta items={meta} className="mt-3" />
        ) : null}

        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-mist/75 md:text-base">
            {description}
          </p>
        ) : null}

        <span className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-teal transition-colors group-hover:text-teal-deep dark:text-teal-light dark:group-hover:text-gold">
          {ctaLabel}
          <EditorialArrow className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );

  const linkClass =
    "block focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-offset-night-deep";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {content}
    </Link>
  );
}
