"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "fade" | "clip" | "scale";

/**
 * Scroll reveal with three transition styles:
 * fade — rises + fades in; scale — grows from 96% with a fade.
 * `clip` is kept as an alias of fade: a clip-path wipe must NOT be used
 * as the initial hidden state of a whileInView element — an element fully
 * clipped with inset(0 0 100% 0) reports zero intersection to
 * IntersectionObserver, so whileInView never fires and the content stays
 * invisible forever (verified live: projects heading, tech heading and
 * contact card never revealed). KineticText words nested inside a
 * clip reveal also get stuck invisible. Fade has none of these problems.
 */
export default function Reveal({ children, delay = 0, className, variant = "fade" }: { children: ReactNode; delay?: number; className?: string; variant?: Variant }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  // NOTE: "clip" intentionally renders as fade (see the comment above).
  const initial =
    variant === "scale"
      ? { opacity: 0, scale: 0.96, y: 16 }
      : { opacity: 0, y: 28 };
  const animate =
    variant === "scale"
      ? { opacity: 1, scale: 1, y: 0 }
      : { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
