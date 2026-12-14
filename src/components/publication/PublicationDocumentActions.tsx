import { cn } from "@/lib/utils";

export type PublicationDocumentAction = {
  href: string;
  label: string;
  /** Primary in-page or primary CTA; secondary for download/print. */
  variant?: "primary" | "secondary";
  download?: string | boolean;
  external?: boolean;
};

type PublicationDocumentActionsProps = {
  actions: PublicationDocumentAction[];
  className?: string;
  "aria-label"?: string;
};

/**
 * Clear hierarchy for document actions (view / download / print).
 * External and download behavior is indicated via attributes and accessible names.
 */
export function PublicationDocumentActions({
  actions,
  className,
  "aria-label": ariaLabel = "Document actions",
}: PublicationDocumentActionsProps) {
  if (actions.length === 0) {
    return null;
  }

  return (
    <nav
      data-publication-document-actions
      aria-label={ariaLabel}
      className={cn("flex flex-wrap gap-3", className)}
    >
      {actions.map((action) => {
        const isPrimary = (action.variant ?? "secondary") === "primary";
        const classes = cn(
          "inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
          isPrimary
            ? "bg-teal text-paper hover:bg-gold hover:text-night"
            : "border border-night/20 text-night hover:border-teal hover:text-teal dark:border-paper/25 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light",
        );

        return (
          <a
            key={`${action.href}-${action.label}`}
            href={action.href}
            className={classes}
            {...(action.download
              ? {
                  download:
                    typeof action.download === "string"
                      ? action.download
                      : true,
                }
              : {})}
            {...(action.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {action.label}
          </a>
        );
      })}
    </nav>
  );
}
