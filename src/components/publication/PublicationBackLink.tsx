import Link from "next/link";
import type { ReactNode } from "react";
import { EditorialChevron } from "@/components/shared/EditorialPrimitives";
import { cn } from "@/lib/utils";

type PublicationBackLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Focus ring offset for deep-teal heroes vs cream bodies. */
  tone?: "light" | "dark";
};

/**
 * Accessible back navigation for publication detail pages (44px target).
 */
export function PublicationBackLink({
  href,
  children,
  className,
  tone = "dark",
}: PublicationBackLinkProps) {
  const toneClasses =
    tone === "light"
      ? "text-paper/85 hover:text-gold focus-visible:ring-offset-teal-deep"
      : "text-teal-deep hover:text-teal dark:text-teal-light dark:hover:text-gold focus-visible:ring-offset-paper dark:focus-visible:ring-offset-night-deep";

  return (
    <Link
      href={href}
      data-publication-back-link
      className={cn(
        "mb-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
        toneClasses,
        className,
      )}
    >
      <EditorialChevron className="h-4 w-4" />
      {children}
    </Link>
  );
}
