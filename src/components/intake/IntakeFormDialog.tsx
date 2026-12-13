"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import IntakeDialog from "@/components/intake/IntakeDialog";
import type { ResolvedImmersionIntake } from "@/lib/intake/immersion-registry";

export function IntakeFallbackLink({
  href,
  onClick,
}: {
  href: string;
  onClick: () => void;
}) {
  const className =
    "inline-flex min-h-11 items-center justify-center rounded-md border border-teal-deep/30 px-4 py-2 text-sm font-semibold text-teal-deep underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:bg-teal-deep hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 dark:border-teal-light/35 dark:text-teal-light dark:hover:bg-teal-light dark:hover:text-night-deep motion-reduce:transition-none";
  const external = href.startsWith("https://");

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={onClick}
        className={className}
      >
        Open the secure hosted form
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      Contact Akomapa instead
    </Link>
  );
}

export default function IntakeFormDialog({
  open,
  resolved,
  onClose,
  onAfterLeave,
  onFallback,
  children,
}: {
  open: boolean;
  resolved: ResolvedImmersionIntake;
  onClose: () => void;
  onAfterLeave: () => void;
  onFallback: () => void;
  children: ReactNode;
}) {
  const { definition, intent, provider } = resolved;

  return (
    <IntakeDialog
      open={open}
      onClose={onClose}
      onAfterLeave={onAfterLeave}
      eyebrow="Global Health Immersion Program"
      title={intent.title}
      description={intent.description}
      closeLabel={`Close ${intent.title.toLowerCase()} form`}
    >
      <div className="space-y-5" data-intake-form-dialog>
        <div className="border border-gold/35 bg-gold/10 p-4">
          <p className="text-sm font-semibold tracking-normal text-teal-deep dark:text-gold-light">
            Before you continue
          </p>
          <p className="mt-2 text-sm leading-6 text-ink/85 dark:text-mist/85">
            {definition.safetyText}
          </p>
        </div>

        {children}

        <div className="border-t border-night/12 pt-4 dark:border-paper/14">
          <p className="max-w-xl text-sm leading-6 text-ink/72 dark:text-mist/72">
            {definition.resumeText} Review our{" "}
            <Link
              href={definition.privacyUrl}
              className="font-semibold underline underline-offset-2"
            >
              privacy notice
            </Link>
            .
          </p>
          <div className="mt-4">
            <IntakeFallbackLink
              href={provider.fallbackUrl}
              onClick={onFallback}
            />
          </div>
        </div>
      </div>
    </IntakeDialog>
  );
}
