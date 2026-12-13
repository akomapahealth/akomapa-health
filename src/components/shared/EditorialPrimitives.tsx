import Link from "next/link";
import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Shared primitives for Akomapa's flat editorial public-page language.
 *
 * These components intentionally avoid gradients, ornamental icon libraries,
 * and client-only behavior. Page families compose them into distinct layouts
 * while sharing section tones, typography, links, and focus treatment.
 */

export function EditorialArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function EditorialChevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function EditorialPlay({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

export type EditorialBandTone = "cream" | "white" | "teal" | "onyx";

const bandToneClasses: Record<EditorialBandTone, string> = {
  cream: "bg-canvas text-fg",
  white: "bg-surface-alt text-fg",
  teal: "bg-teal-deep text-paper",
  onyx: "bg-night-deep text-paper",
};

export type EditorialBandProps = ComponentPropsWithoutRef<"section"> & {
  tone?: EditorialBandTone;
  /** Deprecated: section numbers are no longer rendered. Kept for call-site compatibility. */
  marker?: string;
  containerClassName?: string;
};

export function EditorialBand({
  tone = "cream",
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  marker: _marker,
  className,
  containerClassName,
  children,
  ...props
}: EditorialBandProps) {
  return (
    <section
      data-editorial-band
      data-editorial-tone={tone}
      className={cn(
        "relative isolate overflow-hidden",
        bandToneClasses[tone],
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "site-container relative mx-auto px-4 py-20 md:py-28 lg:py-32",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export type EditorialEyebrowTone = "teal" | "gold" | "light";

const eyebrowToneClasses: Record<EditorialEyebrowTone, string> = {
  teal: "text-teal dark:text-teal-light",
  gold: "text-gold-deep dark:text-gold-light",
  light: "text-paper/80",
};

export function EditorialEyebrow({
  children,
  tone = "teal",
  className,
}: {
  children: ReactNode;
  tone?: EditorialEyebrowTone;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 font-subheading text-sm font-medium tracking-normal before:h-px before:w-6 before:bg-current before:opacity-60",
        eyebrowToneClasses[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}

export function EditorialHeading({
  as: Tag = "h2",
  children,
  className,
  id,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-heading text-title font-medium md:text-[2.5rem] md:leading-[1.08] lg:text-[2.85rem]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function EditorialLead({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-[62ch] text-base font-normal leading-relaxed text-fg-muted md:text-lg",
        className,
      )}
    >
      {children}
    </p>
  );
}

export type EditorialArrowLinkTone = "teal" | "light" | "dark";

const arrowLinkToneClasses: Record<EditorialArrowLinkTone, string> = {
  teal: "text-teal decoration-teal/35 hover:text-teal-deep hover:decoration-current dark:text-teal-light dark:hover:text-teal-pale",
  light: "text-paper decoration-paper/40 hover:decoration-gold",
  dark: "text-fg decoration-fg/30 hover:decoration-current",
};

export function EditorialArrowLink({
  href,
  children,
  tone = "teal",
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  tone?: EditorialArrowLinkTone;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-11 w-fit items-center gap-2 text-[0.95rem] font-semibold underline underline-offset-[0.3em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
        arrowLinkToneClasses[tone],
        className,
      )}
    >
      {children}
      <EditorialArrow className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export type EditorialButtonVariant =
  | "solid"
  | "amber"
  | "outline"
  | "light"
  | "outline-light";

const buttonVariantClasses: Record<EditorialButtonVariant, string> = {
  solid:
    "bg-teal-deep text-paper hover:bg-teal dark:bg-teal-light dark:text-night-deep dark:hover:bg-teal-pale",
  amber: "bg-gold text-night hover:bg-gold-light",
  outline:
    "border border-fg/25 text-fg hover:border-fg hover:bg-fg/[0.04]",
  light: "bg-paper text-teal-deep hover:bg-white",
  "outline-light":
    "border border-paper/50 text-paper hover:border-paper hover:bg-paper/10",
};

/**
 * Class string for editorial calls to action. Exported so real `<button>`
 * actions can match `EditorialButton` links exactly.
 */
export function editorialButtonClassName(
  variant: EditorialButtonVariant = "solid",
  className?: string,
) {
  return cn(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:active:scale-100",
    buttonVariantClasses[variant],
    className,
  );
}

export type EditorialButtonProps = {
  children: ReactNode;
  href: string;
  variant?: EditorialButtonVariant;
  icon?: boolean;
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

export function EditorialButton({
  children,
  href,
  variant = "solid",
  icon = true,
  external = false,
  className,
  onClick,
}: EditorialButtonProps) {
  const classes = editorialButtonClassName(variant, className);

  const content = (
    <>
      {children}
      {icon ? (
        <EditorialArrow className="transition-transform group-hover:translate-x-0.5" />
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {content}
    </Link>
  );
}
