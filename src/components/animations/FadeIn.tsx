import type { ReactNode } from "react";
import type { FadeDirection } from "@/lib/motion/tokens";

/*
 * Scroll reveals as plain markup. The site-wide ScrollDirector (GSAP) animates anything
 * marked `data-motion="fade"` / `"stagger"`, so these render finished on the server, work
 * without JavaScript, and share the homepage's easing and timing. Reduced motion: no-op.
 *
 * `once` and `amount` are accepted for call-site compatibility; reveals always play once.
 */

type ViewportAmount = number | "some" | "all";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  direction?: FadeDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: ViewportAmount;
  as?: "div" | "li";
};

export function FadeIn({ children, className, direction = "up", delay = 0, as: Tag = "div" }: FadeInProps) {
  return (
    <Tag
      data-reveal
      data-motion="fade"
      data-direction={direction}
      data-delay={delay || undefined}
      className={className || undefined}
    >
      {children}
    </Tag>
  );
}

/** Alias for semantic clarity — same behavior as {@link FadeIn}. */
export const SectionReveal = FadeIn;

type FadeInStaggerProps = {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
  amount?: ViewportAmount;
};

export function FadeInStagger({ children, className }: FadeInStaggerProps) {
  return (
    <div data-reveal data-motion="stagger" className={className || undefined}>
      {children}
    </div>
  );
}

type FadeInStaggerItemProps = {
  children: ReactNode;
  className?: string;
  direction?: FadeDirection;
  duration?: number;
};

export function FadeInStaggerItem({ children, className }: FadeInStaggerItemProps) {
  return (
    <div data-reveal data-motion-item className={className || undefined}>
      {children}
    </div>
  );
}
