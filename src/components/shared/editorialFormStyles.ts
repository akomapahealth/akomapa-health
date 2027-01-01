import { cn } from "@/lib/utils";

/** Shared field chrome for conversion-family forms (contact + donate). */
export const editorialFieldClassName = cn(
  "h-12 min-h-12 w-full rounded-md border border-teal/45 bg-paper px-4 font-body text-base text-night shadow-none",
  "placeholder:text-ink/65",
  "transition-[border-color,box-shadow,background-color] duration-200 ease-out",
  "hover:border-teal/75 hover:bg-white",
  "focus-visible:border-gold focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-focus/45 focus-visible:ring-offset-2",
  "disabled:cursor-not-allowed disabled:opacity-60",
  "dark:border-teal-light/45 dark:bg-night-deep dark:text-paper dark:placeholder:text-mist/65",
  "dark:hover:border-teal-light/75 dark:hover:bg-night",
  "dark:focus-visible:border-gold-light dark:focus-visible:bg-night dark:focus-visible:ring-gold-light/40",
);

export const editorialTextareaClassName = cn(
  editorialFieldClassName,
  "h-auto min-h-[10rem] resize-y py-3 leading-relaxed",
);

export const editorialLabelClassName = cn(
  "font-subheading text-xs font-bold uppercase tracking-[0.14em] text-teal-deep",
  "dark:text-teal-light",
);

export const editorialSelectTriggerClassName = cn(
  editorialFieldClassName,
  "justify-between gap-2 data-[placeholder]:text-ink/45 dark:data-[placeholder]:text-mist/45",
);

export const editorialPrimaryButtonClassName = cn(
  "h-12 min-h-12 w-full rounded-md bg-teal px-6 py-3 font-subheading text-sm font-semibold text-paper shadow-none",
  "hover:bg-gold hover:text-night",
  "focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
  "disabled:cursor-not-allowed disabled:opacity-55",
  "sm:w-auto md:text-base",
);

export const editorialAmberButtonClassName = cn(
  "h-12 min-h-12 w-full rounded-md bg-gold px-6 py-3 font-subheading text-sm font-semibold text-night shadow-none",
  "hover:bg-night hover:text-paper",
  "focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
  "disabled:cursor-not-allowed disabled:opacity-55",
  "sm:w-auto md:text-base",
);

export const editorialFormShellClassName = cn(
  "border border-night/10 bg-white p-6 shadow-[0_1px_0_rgba(28,31,30,0.04)] sm:p-8",
  "dark:border-paper/15 dark:bg-night dark:shadow-none",
);

/**
 * 44×44 CSS px hit area for conversion-family tel/mailto text controls.
 * Phone links should also add `h-11 w-fit whitespace-nowrap` so they cannot wrap under 44px.
 */
export const editorialContactLinkClassName = cn(
  "inline-flex min-h-[44px] min-w-[44px] items-center leading-none",
);
