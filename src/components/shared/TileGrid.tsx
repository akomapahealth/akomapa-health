import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Tile = { title: string; body?: string; meta?: string; figure?: ReactNode; figureLabel?: string };

/**
 * Rounded tiles for parallel items (themes, features, benefits). The order number
 * sits large and faint in the corner, so sequence reads without a ruled table.
 */
export default function TileGrid({
  items,
  tone = "light",
  className,
}: {
  items: readonly Tile[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const cols = items.length % 3 === 0 || items.length > 4 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  return (
    <ol data-motion="stagger" className={cn("grid gap-3", cols, className)}>
      {items.map((item, index) => (
        <li
          key={item.title}
          data-motion-item
          className={cn(
            "relative flex min-h-56 flex-col justify-end overflow-hidden rounded-[1.5rem] p-7 md:p-8",
            tone === "dark" ? "bg-paper/[0.07] text-paper ring-1 ring-paper/10" : "bg-surface-alt text-fg",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-5 right-6 font-heading text-[3.5rem] font-medium leading-none tracking-[-0.06em]",
              tone === "dark" ? "text-gold-light/35" : "text-teal-deep/15 dark:text-teal-light/20",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {item.figure ? (
            <div className="mb-5">
              <div
                className={cn(
                  "font-heading text-[clamp(2.75rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.05em]",
                  tone === "dark" ? "text-gold-light" : "text-teal-deep dark:text-teal-light",
                )}
              >
                {item.figure}
              </div>
              {item.figureLabel ? (
                <p className={cn("mt-2 text-sm", tone === "dark" ? "text-paper/65" : "text-fg-muted")}>{item.figureLabel}</p>
              ) : null}
            </div>
          ) : null}
          {item.meta ? (
            <p className={cn("mb-3 text-sm font-semibold", tone === "dark" ? "text-gold-light" : "text-teal-deep dark:text-teal-light")}>
              {item.meta}
            </p>
          ) : null}
          <h4 className="max-w-[18ch] font-heading text-2xl font-medium leading-tight tracking-[-0.025em]">{item.title}</h4>
          {item.body ? (
            <p className={cn("mt-3 leading-relaxed", tone === "dark" ? "text-paper/75" : "text-fg-muted")}>{item.body}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
