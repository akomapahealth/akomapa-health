"use client";

import type { ReactNode } from "react";
import { useIntakeDialog } from "@/components/intake/IntakeDialogProvider";
import {
  EditorialArrow,
  type EditorialButtonVariant,
} from "@/components/shared/EditorialPrimitives";
import { cn } from "@/lib/utils";

const buttonVariantClasses: Record<EditorialButtonVariant, string> = {
  solid: "bg-teal text-paper hover:bg-gold hover:text-night",
  amber: "bg-gold text-night hover:bg-night hover:text-paper",
  outline:
    "border border-night/20 text-night hover:border-teal hover:text-teal dark:border-paper/25 dark:text-paper dark:hover:border-teal-light dark:hover:text-teal-light",
  light: "bg-paper text-teal hover:bg-gold hover:text-night",
  "outline-light":
    "border border-paper/60 text-paper hover:bg-paper hover:text-teal",
};

type OpenImmersionInterestCtaProps = {
  children: ReactNode;
  variant?: EditorialButtonVariant;
  icon?: boolean;
  className?: string;
  /** Compact text-link style used in pathway/opportunity cards. */
  appearance?: "button" | "text-link";
};

/**
 * Opens the shared program-interest intake dialog.
 * Use this for closed Google Form CTAs that ask students to join or register interest.
 */
export default function OpenImmersionInterestCta({
  children,
  variant = "amber",
  icon = true,
  className,
  appearance = "button",
}: OpenImmersionInterestCtaProps) {
  const { openIntake } = useIntakeDialog();
  const open = (trigger: HTMLElement) =>
    openIntake(
      {
        formType: "program_interest",
        programId: "global-health-immersion-program",
        contextId: "immersion",
      },
      trigger,
    );

  if (appearance === "text-link") {
    return (
      <button
        type="button"
        onClick={(event) => open(event.currentTarget)}
        className={cn(
          "group inline-flex min-h-11 items-center font-subheading text-sm font-semibold tracking-normal text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light dark:hover:text-gold-light",
          className,
        )}
      >
        {children}
        <EditorialArrow className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(event) => open(event.currentTarget)}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 md:text-base",
        buttonVariantClasses[variant],
        className,
      )}
    >
      {children}
      {icon ? (
        <EditorialArrow className="transition-transform group-hover:translate-x-0.5" />
      ) : null}
    </button>
  );
}
