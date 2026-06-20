"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// One easing curve and one set of durations for the whole site, so motion
// feels like a system rather than a pile of defaults. Slow, settled, no spring.
export const EASE = [0.22, 0.61, 0.36, 1] as const;
export const DURATION = 0.7;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds */
  delay?: number;
  /** Travel distance for the slide-up, in px */
  y?: number;
  /** HTML tag to render */
  as?: "div" | "section" | "li" | "article";
};

/**
 * Gentle fade + slide-up the first time an element scrolls into view.
 * Respects reduced-motion by rendering in its final state.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: DURATION, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent for staggered children. Pair with <RevealItem>: the parent waits for
 * the group to enter view, then releases its children one beat after another.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "section";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-90px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  y = 22,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  as?: "div" | "li" | "article";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
      }}
    >
      {children}
    </MotionTag>
  );
}
