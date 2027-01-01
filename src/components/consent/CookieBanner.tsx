"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cookie } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION_EASE, motionDurations } from "@/lib/motion/tokens";
import { useCookieConsent } from "@/components/consent/ConsentProvider";
import {
  consentBodyClassName,
  consentChoiceButtonClassName,
  consentSurfaceClassName,
  consentTextButtonClassName,
} from "@/components/consent/styles";

// Phones get tighter type so each choice stays on one line. Accept and reject
// share the class, so neither can end up more prominent.
const bannerChoiceButtonClassName = cn(
  consentChoiceButtonClassName,
  "min-h-11 px-2 py-2 text-[0.8125rem] tracking-tight sm:min-h-12 sm:px-3 sm:py-3 sm:text-sm sm:tracking-normal",
);

const bannerTextButtonClassName = cn(
  consentTextButtonClassName,
  "min-h-9 text-[0.8125rem] sm:min-h-11 sm:text-sm",
);

type BannerPhase = "hidden" | "prompt" | "confirmed";

/**
 * First-visit cookie choice. Non-modal: it never traps or steals focus while
 * prompting, and it sits first in the DOM so keyboard and screen-reader users
 * reach it before page content, while staying pinned to the bottom visually.
 *
 * After a choice it swaps to a short confirmation (GOV.UK pattern) and moves
 * focus there, so focus is not lost when the buttons disappear.
 */
export default function CookieBanner() {
  const {
    status,
    analytics,
    hasChosenInThisTab,
    acceptOptional,
    rejectOptional,
    openSettings,
    isSettingsOpen,
  } = useCookieConsent();
  const [phase, setPhase] = useState<BannerPhase>("hidden");
  const confirmationRef = useRef<HTMLDivElement>(null);
  const shouldFocusConfirmationRef = useRef(false);
  const pathname = usePathname();
  const lastPathnameRef = useRef(pathname);
  const headingId = useId();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (status === "undecided") {
      setPhase("prompt");
    } else if (status === "decided") {
      // A choice from another tab just retires the prompt; only a choice made
      // here earns the confirmation (and its focus move).
      const next = hasChosenInThisTab ? "confirmed" : "hidden";
      shouldFocusConfirmationRef.current = hasChosenInThisTab;
      setPhase((current) => (current === "prompt" ? next : current));
    }
  }, [status, hasChosenInThisTab]);

  // Move focus once, after the settings dialog (if open) has closed. Later
  // dialog openings must keep their own focus return.
  useEffect(() => {
    if (phase !== "confirmed" || isSettingsOpen) return;
    if (!shouldFocusConfirmationRef.current) return;
    shouldFocusConfirmationRef.current = false;
    confirmationRef.current?.focus();
  }, [phase, isSettingsOpen]);

  // The confirmation is transient: leaving the page dismisses it.
  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;
    setPhase((current) => (current === "confirmed" ? "hidden" : current));
  }, [pathname]);

  return (
    <AnimatePresence>
      {phase !== "hidden" ? (
        <motion.section
          key="cookie-banner"
          aria-labelledby={headingId}
          data-cookie-banner
          data-lenis-prevent=""
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : 8 }}
          transition={{ duration: reduced ? 0 : motionDurations.enter, ease: [...MOTION_EASE] }}
          className={cn(
            consentSurfaceClassName,
            // Height stays below the sticky header (~4.5rem) on short screens.
            "fixed inset-x-0 bottom-0 z-[45] max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-t-3xl border-b-0",
            "px-4 pt-4 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
            "sm:inset-x-auto sm:bottom-4 sm:left-4 sm:max-h-[calc(100dvh-6rem)] sm:w-[min(33rem,calc(100vw-2rem))] sm:rounded-3xl sm:border sm:p-6 lg:left-6",
          )}
        >
          {phase === "prompt" ? (
            <div className="space-y-2.5 sm:space-y-3">
              <div className="space-y-1.5 sm:space-y-2">
                <h2
                  id={headingId}
                  className="consent-question font-heading"
                >
                  <Cookie size={30} strokeWidth={1.5} aria-hidden />
                  Can we use optional analytics cookies?
                </h2>
                <p className={cn(consentBodyClassName, "leading-snug sm:leading-relaxed")}>
                  Necessary storage keeps this site working. With your
                  permission, Google Analytics cookies would show us which
                  pages are useful. We don&apos;t use advertising cookies.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={acceptOptional}
                  className={bannerChoiceButtonClassName}
                >
                  Accept optional cookies
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className={bannerChoiceButtonClassName}
                >
                  Reject optional cookies
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-3 sm:border-t sm:border-hairline sm:pt-1">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={openSettings}
                  className={bannerTextButtonClassName}
                >
                  Cookie settings
                </button>
                <Link href="/cookie-policy" className={bannerTextButtonClassName}>
                  Cookie Policy
                </Link>
              </div>
            </div>
          ) : (
            <div
              ref={confirmationRef}
              tabIndex={-1}
              className="space-y-4 rounded-sm focus:outline-none"
            >
              <div className="space-y-2">
                <h2
                  id={headingId}
                  className="font-heading text-lg font-medium leading-snug text-night dark:text-paper"
                >
                  {analytics
                    ? "You've accepted optional cookies."
                    : "You've rejected optional cookies."}
                </h2>
                <p className={consentBodyClassName}>
                  You can change your choice at any time from{" "}
                  <strong className="font-semibold">Cookie settings</strong> in
                  the footer.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhase("hidden")}
                className={cn(consentChoiceButtonClassName, "sm:w-auto")}
              >
                Hide this message
              </button>
            </div>
          )}
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
