"use client";

import type { ReactNode } from "react";
import {
  EditorialArrow,
  type EditorialButtonVariant,
} from "@/components/shared/EditorialPrimitives";
import { useIntakeDialog } from "@/components/intake/IntakeDialogProvider";
import type { PurposeSpecificRequest } from "@/components/intake/PurposeSpecificIntakeForm";
import { cn } from "@/lib/utils";

const variants: Record<EditorialButtonVariant, string> = {
  solid: "bg-teal text-paper hover:bg-gold hover:text-night",
  amber: "bg-gold text-night hover:bg-night hover:text-paper",
  outline:
    "border border-night/20 hover:border-teal hover:text-teal dark:border-paper/25 dark:text-paper",
  light: "bg-paper text-teal hover:bg-gold hover:text-night",
  "outline-light":
    "border border-paper/60 text-paper hover:bg-paper hover:text-teal",
};

export default function OpenIntakeCta({
  request,
  children,
  variant = "amber",
  appearance = "button",
  className,
}: {
  request: PurposeSpecificRequest;
  children: ReactNode;
  variant?: EditorialButtonVariant;
  appearance?: "button" | "text-link";
  className?: string;
}) {
  const { openIntake } = useIntakeDialog();
  return (
    <button
      type="button"
      onClick={(event) => openIntake(request, event.currentTarget)}
      className={cn(
        appearance === "text-link"
          ? "group inline-flex min-h-11 items-center font-subheading text-sm font-semibold tracking-normal text-teal transition-colors hover:text-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 dark:text-teal-light"
          : "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 md:text-base",
        appearance === "button" && variants[variant],
        className,
      )}
    >
      {children}
      <EditorialArrow className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
