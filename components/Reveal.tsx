"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "fade" | "clip" | "scale";

/**
 * Scroll reveal with three transition styles:
 * fade — rises + fades in; clip — wipes in from the bottom (section transitions);
 * scale — grows from 96% with a fade. Reduced-motion renders content statically.
 */
export default function Reveal({ children, delay = 0, className, variant = "fade" }: { children: ReactNode; delay?: number; className?: string; variant?: Variant }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  const initial =
    variant === "clip"
      ? { opacity: 0, clipPath: "inset(0 0 100% 0)" }
      : variant === "scale"
        ? { opacity: 0, scale: 0.96, y: 16 }
        : { opacity: 0, y: 28 };
  const animate =
    variant === "clip"
      ? { opacity: 1, clipPath: "inset(0 0 0% 0)" }
      : variant === "scale"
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
