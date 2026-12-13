"use client";

import { motion, type Variants } from "framer-motion";
import { ReactNode } from "react";
import {
  defaultScrollViewport,
  defaultStaggerScrollViewport,
  fadeUpStaggerContainerVariants,
  fadeUpStaggerItemVariants,
  fadeUpVariants,
  motionDurations,
  type FadeDirection,
} from "@/lib/motion/tokens";

type FadeInDirection = FadeDirection;

/** Matches Framer Motion whileInView viewport — tall sections need `"some"` so any visibility triggers. */
type ViewportAmount = number | "some" | "all";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  direction?: FadeInDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: ViewportAmount;
  as?: keyof typeof motionElements;
};

const motionElements = {
  div: motion.div,
  li: motion.li,
};

export function FadeIn({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = motionDurations.enter,
  once = true,
  amount = defaultScrollViewport.amount,
  as = "div",
}: FadeInProps) {
  const variants: Variants = fadeUpVariants({ direction, duration, delay });

  const MotionComponent = motionElements[as];

  return (
    <MotionComponent
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      className={className}
    >
      {children}
    </MotionComponent>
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

export function FadeInStagger({
  children,
  className = "",
  staggerDelay = motionDurations.staggerContainer,
  once = true,
  amount = defaultStaggerScrollViewport.amount,
}: FadeInStaggerProps) {
  const containerVariants: Variants =
    fadeUpStaggerContainerVariants(staggerDelay);

  return (
    <motion.div
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type FadeInStaggerItemProps = {
  children: ReactNode;
  className?: string;
  direction?: FadeInDirection;
  duration?: number;
};

export function FadeInStaggerItem({
  children,
  className = "",
  direction = "up",
  duration = motionDurations.enter,
}: FadeInStaggerItemProps) {
  const itemVariants: Variants = fadeUpStaggerItemVariants({
    direction,
    duration,
  });

  return (
    <motion.div data-reveal variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
