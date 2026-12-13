"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type BentoTone = "teal" | "gold";

export type BentoGridItem = {
  title: string;
  description: string;
  icon?: React.ReactNode;
  span?: "default" | "wide" | "tall";
  eyebrow?: string;
};

export type BentoMetricItem = {
  value: string;
  label: string;
  icon?: React.ReactNode;
  eyebrow?: string;
  span?: "default" | "wide";
};

type FeatureSectionWithBentoGridProps = {
  badge: string;
  title: string;
  description: string;
  tone?: BentoTone;
  compact?: boolean;
  icon?: React.ReactNode;
  highlightLabel: string;
  highlightValue: string;
  supportingCopy?: string;
  items: BentoGridItem[];
  className?: string;
  itemClassName?: string;
};

const toneStyles: Record<
  BentoTone,
  {
    badge: string;
    iconWrap: string;
    highlight: string;
    itemGlow: string;
    border: string;
    hoverBorder: string;
    eyebrow: string;
  }
> = {
  teal: {
    badge: "border-teal-light/30 bg-teal-light/10 text-teal-light",
    iconWrap: "bg-teal-light/10 text-teal-light border-teal-light/20",
    highlight: "from-teal-light/14 via-teal-light/8 to-transparent",
    itemGlow: "before:bg-teal-light/12",
    border: "#66C4DC",
    hoverBorder: "rgba(102, 196, 220, 0.32)",
    eyebrow: "text-teal-light"
  },
  gold: {
    badge: "border-gold-light/30 bg-gold-light/10 text-gold-light",
    iconWrap: "bg-gold-light/10 text-gold-light border-gold-light/20",
    highlight: "from-gold-light/16 via-gold-light/8 to-transparent",
    itemGlow: "before:bg-gold-light/12",
    border: "#F5C94D",
    hoverBorder: "rgba(245, 201, 77, 0.32)",
    eyebrow: "text-gold-light"
  }
};

const spanClasses: Record<NonNullable<BentoGridItem["span"]>, string> = {
  default: "md:col-span-1 md:row-span-1",
  wide: "md:col-span-2 md:row-span-1",
  tall: "md:col-span-1 md:row-span-2"
};

const metricSpanClasses: Record<NonNullable<BentoMetricItem["span"]>, string> = {
  default: "md:col-span-1",
  wide: "md:col-span-2"
};

function hoverBorderStyle(borderColor: string): React.CSSProperties {
  return {
    ["--homepage-hover-border-color" as string]: borderColor
  };
}

function FeatureSectionWithBentoGrid({
  badge,
  title,
  description,
  tone = "teal",
  compact = false,
  icon,
  highlightLabel,
  highlightValue,
  supportingCopy,
  items,
  className,
  itemClassName
}: FeatureSectionWithBentoGridProps) {
  const styles = toneStyles[tone];

  if (compact) {
    return (
      <article
        className={cn(
          "homepage-hover-panel relative h-full overflow-hidden rounded-xl border border-paper/10 bg-teal-deep/55 p-4 shadow-[0_24px_70px_rgba(15,76,92,0.18)] backdrop-blur-sm sm:p-5 md:p-6",
          className
        )}
        style={hoverBorderStyle("rgba(252, 250, 239, 0.18)")}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-br opacity-90",
            styles.highlight
          )}
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white/5 to-transparent" />

        <div className="relative z-10 flex h-full flex-col gap-3 md:gap-4">
          <div className="grid gap-3 xl:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] md:gap-4">
            <div className="relative overflow-hidden rounded-xl border border-paper/10 bg-paper/[0.06] p-5 md:p-6 xl:min-h-[280px]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div className="flex items-start justify-between gap-4">
                <Badge
                  variant="outline"
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold tracking-normal",
                    styles.badge
                  )}
                >
                  {badge}
                </Badge>
                {icon ? (
                  <div className={cn("flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border", styles.iconWrap)}>
                    {icon}
                  </div>
                ) : null}
              </div>

              <div className="mt-6 max-w-xl">
                <h3 className="text-[1.6rem] font-semibold leading-tight text-paper md:text-[1.9rem]">
                  {title}
                </h3>
                <p className="mt-4 text-[15px] leading-7 text-mist md:text-base">
                  {description}
                </p>
              </div>

              {supportingCopy ? (
                <div className="mt-6 border-t border-paper/10 pt-4">
                  <p className="max-w-xl text-sm leading-6 text-mist/90 md:text-[15px]">
                    {supportingCopy}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="grid gap-3 md:gap-4">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-paper/10 bg-paper/[0.07] p-5 md:p-6 xl:min-h-[280px]">
                <div
                  className="absolute left-0 top-0 h-1 w-20 rounded-full"
                  style={{ backgroundColor: styles.border }}
                />
                <div>
                  <p className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                    {highlightLabel}
                  </p>
                  <p className="mt-4 text-[2.5rem] font-semibold tracking-tight text-paper md:text-[2.9rem]">
                    {highlightValue}
                  </p>
                </div>
                <p className="mt-6 max-w-xs text-sm leading-6 text-mist md:text-[15px]">
                  Stronger health systems start earlier, closer to communities, and with people equipped to sustain care.
                </p>
              </div>
            </div>
          </div>

          <ul
            className="grid auto-rows-fr gap-3 md:grid-cols-2 md:gap-4"
            aria-label={`${title} supporting points`}
          >
            {items.map((item, index) => (
              <li
                key={item.title}
                className={cn(
                  "homepage-hover-card relative isolate overflow-hidden rounded-xl border border-paper/10 bg-paper/[0.05] p-4 md:p-5",
                  styles.itemGlow,
                  spanClasses[item.span ?? "default"]
                )}
                style={hoverBorderStyle("rgba(252, 250, 239, 0.18)")}
              >
                <div
                  className="absolute left-0 top-0 h-1 w-16 rounded-full"
                  style={{ backgroundColor: styles.border }}
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    {item.icon ? (
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl border", styles.iconWrap)}>
                        {item.icon}
                      </div>
                    ) : (
                      <span className={cn("inline-flex min-w-10 items-center justify-center rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.22em]", styles.badge)}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    )}
                    <span className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                      {item.eyebrow ?? "Key point"}
                    </span>
                  </div>

                  <div className="mt-5 md:mt-6">
                    <h4 className="text-[0.98rem] font-semibold text-paper md:text-lg">{item.title}</h4>
                    <p className="mt-3 text-sm leading-6 text-mist md:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-xl border border-paper/10 bg-teal-deep/50 shadow-[0_24px_70px_rgba(15,76,92,0.18)] backdrop-blur-sm",
        compact ? "p-5 md:p-6" : "p-6 md:p-8",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-br opacity-90",
          styles.highlight
        )}
      />
      <div className="pointer-events-none absolute inset-y-8 right-0 w-px bg-gradient-to-b from-transparent via-paper/12 to-transparent" />

      <div className={cn("relative z-10 flex flex-col", compact ? "gap-4" : "gap-6")}>
        <div className={cn("flex items-start justify-between gap-4 border-b border-paper/10", compact ? "pb-4" : "pb-6")}>
          <div className="max-w-xl space-y-4">
            <Badge
              variant="outline"
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold tracking-normal",
                styles.badge
              )}
            >
              {badge}
            </Badge>
            <div className={cn(compact ? "space-y-2" : "space-y-3")}>
              <h3 className={cn("font-heading font-medium leading-tight text-paper", compact ? "text-[1.8rem] md:text-[2.15rem]" : "text-2xl md:text-[2rem]")}>
                {title}
              </h3>
              <p className={cn("text-mist", compact ? "text-[15px] leading-6 md:text-base" : "text-base leading-7 md:text-lg")}>
                {description}
              </p>
            </div>
          </div>

          <div className={cn("flex flex-shrink-0 items-center justify-center rounded-xl border", compact ? "h-12 w-12" : "h-14 w-14", styles.iconWrap)}>
            {icon}
          </div>
        </div>

        <div className={cn("grid items-start", compact ? "gap-3 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] md:gap-4" : "gap-4 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.35fr)] md:gap-5")}>
          <div className={cn("rounded-xl border border-paper/10 bg-paper/[0.05]", compact ? "p-4 md:p-5" : "p-5 md:p-6")}>
            <div>
              <p className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                {highlightLabel}
              </p>
              <p className={cn("font-heading font-medium tracking-tight text-paper", compact ? "mt-2 text-[2.5rem] md:text-[2.9rem]" : "mt-3 text-4xl md:text-5xl")}>
                {highlightValue}
              </p>
            </div>
            {supportingCopy ? (
              <p className={cn("text-mist", compact ? "mt-4 text-sm leading-5.5 md:text-[15px]" : "mt-6 text-sm leading-6 md:text-base")}>
                {supportingCopy}
              </p>
            ) : null}
          </div>

          <ul
            className={cn(
              "grid auto-rows-fr",
              compact ? "gap-3 md:grid-cols-2 md:gap-4" : "gap-4 md:grid-cols-2 md:gap-5"
            )}
            aria-label={`${title} supporting points`}
          >
            {items.map((item) => (
              <li
                key={item.title}
                className={cn(
                  "homepage-hover-card relative isolate overflow-hidden rounded-xl border border-paper/10 bg-paper/[0.05] p-5 md:p-6",
                  compact && "p-4 md:p-5",
                  styles.itemGlow,
                  spanClasses[item.span ?? "default"],
                  itemClassName
                )}
                style={hoverBorderStyle("rgba(252, 250, 239, 0.18)")}
              >
                <div
                  className="absolute left-0 top-0 h-1 w-20 rounded-full"
                  style={{ backgroundColor: styles.border }}
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className={cn("flex items-center justify-center rounded-xl border", compact ? "h-10 w-10" : "h-11 w-11", styles.iconWrap)}>
                      {item.icon}
                    </div>
                    {item.eyebrow ? (
                      <span className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                        {item.eyebrow}
                      </span>
                    ) : null}
                  </div>

                  <div className={cn(compact ? "mt-5" : "mt-8")}>
                    <h4 className={cn("font-heading font-medium text-paper", compact ? "text-base md:text-lg" : "text-lg md:text-xl")}>
                      {item.title}
                    </h4>
                    <p className={cn("text-mist", compact ? "mt-2 text-sm leading-5.5 md:text-[15px]" : "mt-3 text-sm leading-6 md:text-base")}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

type BentoMetricsGroupProps = {
  badge: string;
  title: string;
  description: string;
  tone?: BentoTone;
  leadValue: string;
  leadLabel: string;
  leadIcon?: React.ReactNode;
  supportingCopy?: string;
  items: BentoMetricItem[];
  className?: string;
};

function BentoMetricsGroup({
  badge,
  title,
  description,
  tone = "teal",
  leadValue,
  leadLabel,
  leadIcon,
  supportingCopy,
  items,
  className
}: BentoMetricsGroupProps) {
  const styles = toneStyles[tone];

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-xl border border-mist bg-white/80 p-5 shadow-[0_24px_60px_rgba(28,31,30,0.08)] backdrop-blur-sm md:p-8 lg:p-10 dark:border-ink dark:bg-night/80",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-br from-white/60 via-transparent to-transparent dark:from-white/5" />

      <div className="relative z-10">
        <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:gap-5">
          <div
            className="homepage-hover-card rounded-xl border border-mist bg-paper/75 p-6 md:p-8 dark:border-ink dark:bg-ink/70"
            style={hoverBorderStyle(styles.hoverBorder)}
          >
            <Badge
              variant="outline"
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold tracking-normal",
                styles.badge
              )}
            >
              {badge}
            </Badge>
            <h3 className="mt-5 max-w-2xl font-heading text-2xl font-medium leading-tight text-night md:text-[2rem] dark:text-paper">
              {title}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink/80 md:text-lg dark:text-mist/80">
              {description}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-1">
            <div
              className="homepage-hover-card relative overflow-hidden rounded-xl border border-mist bg-white/90 p-6 dark:border-ink dark:bg-night/75"
              style={hoverBorderStyle(styles.hoverBorder)}
            >
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                    Lead indicator
                  </p>
                  <p className="mt-4 font-heading text-4xl font-medium tracking-tight text-night md:text-5xl dark:text-paper">
                    {leadValue}
                  </p>
                  <p className="mt-3 text-base font-medium text-night dark:text-paper">
                    {leadLabel}
                  </p>
                </div>
                {leadIcon ? (
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl border", styles.iconWrap)}>
                    {leadIcon}
                  </div>
                ) : (
                  <span className={cn("inline-flex min-w-10 items-center justify-center rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.22em]", styles.badge)}>
                    01
                  </span>
                )}
              </div>
            </div>

            {supportingCopy ? (
              <div
                className="homepage-hover-card rounded-xl border border-mist bg-paper/65 p-6 dark:border-ink dark:bg-ink/65"
                style={hoverBorderStyle(styles.hoverBorder)}
              >
                <p className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                  What this unlocks
                </p>
                <p className="mt-4 text-sm leading-6 text-ink/80 md:text-base dark:text-mist/80">
                  {supportingCopy}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <ul className="mt-4 grid auto-rows-fr gap-3 sm:grid-cols-2 2xl:grid-cols-4 md:gap-4" aria-label={`${title} metrics`}>
          {items.map((item, index) => (
            <li
              key={`${item.value}-${item.label}`}
              className={cn(
                "homepage-hover-card relative overflow-hidden rounded-xl border border-mist bg-white/85 p-4 dark:border-ink dark:bg-ink/70 md:p-5",
                metricSpanClasses[item.span ?? "default"]
              )}
              style={hoverBorderStyle(styles.hoverBorder)}
            >
              <div
                className="absolute left-0 top-0 h-1 w-20 rounded-full"
                style={{ backgroundColor: styles.border }}
              />
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  {item.icon ? (
                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl border", styles.iconWrap)}>
                      {item.icon}
                    </div>
                  ) : (
                    <span className={cn("inline-flex min-w-10 items-center justify-center rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.22em]", styles.badge)}>
                      {String(index + 2).padStart(2, "0")}
                    </span>
                  )}
                  {item.icon && item.eyebrow ? (
                    <span className={cn("text-xs font-semibold tracking-normal", styles.eyebrow)}>
                      {item.eyebrow}
                    </span>
                  ) : null}
                </div>
                <div className="mt-6">
                  <p className="font-heading text-3xl font-medium tracking-tight text-night md:text-4xl dark:text-paper">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/80 md:text-base dark:text-mist/80">
                    {item.label}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export { BentoMetricsGroup, FeatureSectionWithBentoGrid };
