"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION_EASE, motionDurations } from "@/lib/motion/tokens";
import { useAnnouncements } from "@/components/announcement/AnnouncementProvider";
import { ANNOUNCEMENT_TIP_SESSION_KEY as TIP_DISMISSED_SESSION_KEY } from "@/config/storage-keys";
const TIP_REVEAL_DELAY_MS = 2000;

/**
 * Floating announcement entry point (bottom-right, chatbot-style).
 * Stays fixed on scroll so users can reopen announcements from any page.
 *
 * The "nudge" tip resurfaces once per browser session for every visitor
 * (new and returning). Dismissing it — or opening the modal — silences it
 * for the rest of the session; it can reappear on the next visit.
 */
export default function AnnouncementTrigger() {
  const { openAnnouncements, hasUnseenAnnouncements, isOpen } = useAnnouncements();
  const [tipDismissed, setTipDismissed] = useState(true);
  const [revealReady, setRevealReady] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(TIP_DISMISSED_SESSION_KEY) === "1";
    } catch {
      dismissed = false;
    }
    setTipDismissed(dismissed);
    if (dismissed) return;

    const timer = setTimeout(() => setRevealReady(true), TIP_REVEAL_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const dismissTipForSession = useCallback(() => {
    setTipDismissed(true);
    try {
      sessionStorage.setItem(TIP_DISMISSED_SESSION_KEY, "1");
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  // Opening the modal (via bell, tip, or first-visit auto-open) silences the
  // tip for the rest of the session so it doesn't bounce back on close.
  useEffect(() => {
    if (isOpen) dismissTipForSession();
  }, [isOpen, dismissTipForSession]);

  const showTip = revealReady && !isOpen && !tipDismissed;
  const label = hasUnseenAnnouncements ? "View new announcements" : "View announcements";

  return (
    <div
      className="fixed bottom-[max(1rem,calc(0.5rem+env(safe-area-inset-bottom)))] right-4 z-40 flex flex-col items-end gap-3 sm:bottom-[max(1.5rem,calc(0.75rem+env(safe-area-inset-bottom)))] sm:right-6"
      data-testid="announcement-trigger-group"
    >
      <AnimatePresence>
        {showTip && (
          <motion.div
            key="announcement-tip"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: motionDurations.enter, ease: [...MOTION_EASE] }}
            className="relative max-w-[min(17rem,calc(100vw-2rem))]"
            data-testid="announcement-trigger-tip"
          >
            <div className="relative rounded-3xl border border-hairline bg-canvas p-4 pr-11 text-fg shadow-[0_24px_48px_-24px_rgb(6_29_35/0.45)] dark:bg-surface">
              <button
                type="button"
                onClick={openAnnouncements}
                className="flex w-full items-start gap-3 rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-night">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-heading text-base font-medium leading-tight tracking-[-0.02em]">
                    What&apos;s new at Akomapa
                  </span>
                  <span className="text-sm leading-snug text-fg-muted">
                    See our latest updates and milestones.
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={dismissTipForSession}
                className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-fg/[0.06] hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                aria-label="Dismiss update tip"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        data-testid="announcement-trigger"
        onClick={openAnnouncements}
        aria-label={label}
        className={cn(
          "relative flex h-14 w-14 items-center justify-center rounded-full",
          "bg-teal-deep text-paper shadow-[0_12px_24px_-12px_rgb(6_29_35/0.6)] dark:bg-teal-light dark:text-night-deep",
          "transition-colors duration-200 hover:bg-gold hover:text-night dark:hover:bg-gold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
        )}
      >
        <Bell className="h-6 w-6 shrink-0" aria-hidden="true" />
        {hasUnseenAnnouncements && (
          <span
            className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-teal-deep dark:bg-night-deep dark:ring-teal-light"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}
