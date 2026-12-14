import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A section's opening: display title on the left, a short lead bottom-aligned on the right.
 * Text colours inherit, so it works on ivory, sand and the dark bands.
 */
export default function SectionIntro({
  id,
  title,
  lead,
  aside,
  as: Tag = "h2",
  className,
}: {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Optional right-column content in place of (or under) the lead, e.g. a link. */
  aside?: ReactNode;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12", className)}>
      <Tag id={id} data-motion="lines" className="section-title font-heading lg:col-span-7">
        {title}
      </Tag>
      {lead || aside ? (
        <div className="lg:col-span-5 lg:pb-2">
          {lead ? <p className="max-w-[46ch] text-base leading-relaxed opacity-80 md:text-lg">{lead}</p> : null}
          {aside ? <div className={cn(lead && "mt-6")}>{aside}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
