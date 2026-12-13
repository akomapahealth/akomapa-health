import Link from "next/link";
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";

type PublicSectionTone = "cream" | "dark" | "teal" | "white";
type PublicSectionSpacing = "compact" | "normal" | "spacious";

const sectionToneClasses: Record<PublicSectionTone, string> = {
  cream: "bg-canvas text-fg",
  dark: "bg-night-deep text-paper",
  teal: "bg-teal-deep text-paper",
  white: "bg-surface-alt text-fg",
};

const sectionSpacingClasses: Record<PublicSectionSpacing, string> = {
  compact: "py-14 md:py-20",
  normal: "py-20 md:py-28",
  spacious: "py-24 md:py-36",
};

export function PublicSection({
  children,
  className,
  containerClassName,
  tone = "cream",
  spacing = "normal",
  withTexture = false,
  ...props
}: ComponentPropsWithoutRef<"section"> & {
  containerClassName?: string;
  tone?: PublicSectionTone;
  spacing?: PublicSectionSpacing;
  withTexture?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        sectionToneClasses[tone],
        sectionSpacingClasses[spacing],
        className,
      )}
      {...props}
    >
      {withTexture ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-hairline"
        />
      ) : null}
      <div className={cn("site-container relative z-10 mx-auto px-4", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function SectionEyebrow({
  children,
  className,
  tone = "teal",
}: {
  children: ReactNode;
  className?: string;
  tone?: "teal" | "gold" | "light";
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 font-subheading text-sm font-medium tracking-normal before:h-px before:w-6 before:bg-current before:opacity-60",
        tone === "teal" && "text-teal dark:text-teal-light",
        tone === "gold" && "text-gold-deep dark:text-gold-light",
        tone === "light" && "text-paper/80",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function PublicSectionHeader({
  eyebrow,
  title,
  description,
  alignment = "center",
  className,
  eyebrowTone,
  titleClassName,
  descriptionClassName,
  titleId,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  alignment?: "left" | "center";
  className?: string;
  eyebrowTone?: "teal" | "gold" | "light";
  titleClassName?: string;
  descriptionClassName?: string;
  titleId?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        alignment === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <SectionEyebrow
          tone={eyebrowTone}
          className={cn(alignment === "center" && "mx-auto")}
        >
          {eyebrow}
        </SectionEyebrow>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "mt-4 font-heading text-headline font-medium text-fg",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-[62ch] text-lg leading-relaxed text-fg-muted md:text-xl",
            alignment === "center" && "mx-auto max-w-3xl",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function SurfaceCard({
  className,
  interactive = false,
  accentColor,
  style,
  ...props
}: ComponentPropsWithoutRef<"div"> & {
  interactive?: boolean;
  accentColor?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-hairline bg-surface",
        interactive && "homepage-hover-card [--homepage-hover-border-color:rgba(0,151,178,0.24)] dark:[--homepage-hover-border-color:rgba(102,196,220,0.28)]",
        className,
      )}
      style={
        accentColor
          ? ({
              ...style,
              "--homepage-hover-border-color": accentColor,
            } as CSSProperties)
          : style
      }
      {...props}
    />
  );
}

export function MediaFrame({
  className,
  children,
  aspect = "portrait",
}: {
  className?: string;
  children: ReactNode;
  aspect?: "portrait" | "wide" | "square" | "browser";
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-card)] bg-surface-alt",
        aspect === "portrait" && "aspect-[4/5]",
        aspect === "wide" && "aspect-[16/10]",
        aspect === "square" && "aspect-square",
        aspect === "browser" && "min-h-[360px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function IconBadge({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline text-teal dark:text-teal-light",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function PublicCta({
  href,
  children,
  variant = "teal",
  className,
  icon = true,
  ...props
}: Omit<ButtonProps, "variant"> & {
  href?: string;
  variant?: "teal" | "gold" | "light" | "outline" | "outline-light";
  icon?: boolean;
}) {
  const variantClassName = cn(
    "h-auto min-h-12 rounded-full px-7 py-3.5 text-base font-semibold",
    variant === "teal" &&
      "bg-teal-deep text-paper hover:bg-teal dark:bg-teal-light dark:text-night-deep dark:hover:bg-teal-pale",
    variant === "gold" &&
      "bg-gold text-night hover:bg-gold-light",
    variant === "light" &&
      "bg-paper text-teal-deep hover:bg-white",
    variant === "outline" &&
      "border border-fg/25 bg-transparent text-fg hover:border-fg hover:bg-fg/[0.04]",
    variant === "outline-light" &&
      "border border-paper/50 bg-transparent text-paper hover:border-paper hover:bg-paper/10",
    className,
  );

  const content = (
    <>
      {children}
      {icon ? <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    return (
      <Button asChild className={variantClassName} {...props}>
        <Link href={href}>{content}</Link>
      </Button>
    );
  }

  if (props.asChild) {
    return (
      <Button className={variantClassName} {...props}>
        {children}
      </Button>
    );
  }

  return (
    <Button className={variantClassName} {...props}>
      {content}
    </Button>
  );
}
