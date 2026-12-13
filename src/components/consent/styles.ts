import { cn } from "@/lib/utils";

/**
 * Shared chrome for the cookie banner and settings dialog.
 *
 * Accept and reject share one class so neither choice is visually favoured
 * (refusing must be as easy and prominent as accepting). Deep teal on cream
 * and light teal on onyx both clear WCAG AA contrast for small bold text.
 */
export const consentChoiceButtonClassName = cn(
  "inline-flex min-h-12 w-full items-center justify-center rounded-md px-5 py-3 text-center",
  "font-subheading text-sm font-semibold leading-snug",
  "bg-teal-deep text-paper transition-[background-color,color,transform] duration-200 ease-out",
  "hover:-translate-y-px hover:bg-gold hover:text-night active:translate-y-0",
  "motion-reduce:transition-colors motion-reduce:hover:translate-y-0",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
  "dark:bg-teal-light dark:text-night-deep dark:hover:bg-gold-light dark:hover:text-night-deep dark:focus-visible:ring-gold-light dark:focus-visible:ring-offset-night",
);

/** Shared by the text buttons and the text links beside them. */
export const consentTextButtonClassName = cn(
  "inline-flex min-h-11 items-center rounded-sm font-subheading text-sm font-semibold text-teal-deep underline decoration-teal/40 underline-offset-4 transition-colors",
  "hover:text-teal hover:decoration-teal",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
  "dark:text-teal-light dark:decoration-teal-light/40 dark:hover:text-gold-light dark:hover:decoration-gold-light dark:focus-visible:ring-gold-light dark:focus-visible:ring-offset-night",
);

export const consentEyebrowClassName =
  "font-subheading text-xs font-bold uppercase tracking-[0.14em] text-teal-deep dark:text-teal-light";

export const consentBodyClassName =
  "font-body text-sm leading-relaxed text-ink dark:text-mist";

export const consentSurfaceClassName = cn(
  "relative border border-teal-deep/15 bg-paper text-night shadow-[0_-8px_32px_rgba(28,31,30,0.12)]",
  "dark:border-paper/15 dark:bg-night dark:text-paper dark:shadow-[0_-8px_32px_rgba(0,0,0,0.45)]",
);
