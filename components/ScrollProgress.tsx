"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Thin gold scroll-progress bar pinned to the top of the page. */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  if (reduce) return null;
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gold"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
