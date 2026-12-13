import { cn } from "@/lib/utils";

type PublicationFilterChipProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
  className?: string;
};

/**
 * Filter chip with selected state communicated by border, weight, and aria-pressed —
 * not color alone.
 */
export function PublicationFilterChip({
  label,
  selected,
  onClick,
  className,
}: PublicationFilterChipProps) {
  return (
    <button
      type="button"
      data-publication-filter-chip
      data-selected={selected ? "true" : "false"}
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
        selected
          ? "border-teal-deep bg-teal-deep font-bold text-paper dark:border-teal-light dark:bg-teal-light dark:text-night-deep"
          : "border-night/20 bg-transparent font-medium text-night hover:border-teal hover:text-teal dark:border-paper/25 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light",
        className,
      )}
    >
      {label}
      {selected ? <span className="sr-only"> (selected)</span> : null}
    </button>
  );
}
