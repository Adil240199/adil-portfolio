"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

/**
 * Subtle cursor spotlight: a soft pink-violet glow that trails the mouse on desktop.
 * Disabled on touch devices and with prefers-reduced-motion.
 */
export default function CursorGlow() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 140, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 140, damping: 18, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => { x.set(e.clientX - 220); y.set(e.clientY - 220); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (reduce) return null;
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[440px] w-[440px] rounded-full md:block"
      style={{ x: sx, y: sy, background: "radial-gradient(circle, rgba(167,139,250,0.12) 0%, rgba(240,166,216,0.06) 45%, transparent 70%)" }}
      aria-hidden="true"
    />
  );
}
