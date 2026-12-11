"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Kinetic headline: words reveal one by one with a rising clip mask.
 * `highlight` marks the word that gets a gold underline sweep,
 * or — with `gradientHighlight` — the italic pink-lavender gradient word
 * from the reference design (no underline in that case).
 */
export default function KineticText({ text, highlight, gradientHighlight = false, className, delay = 0 }: { text: string; highlight?: string; gradientHighlight?: boolean; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => {
        const isHi = highlight !== undefined && w.replace(/[.,!?]/g, "") === highlight;
        const inner = (
          <span className={`relative inline-block ${isHi && gradientHighlight ? "text-gradient-lav" : ""}`}>
            {w}
            {isHi && !gradientHighlight && (
              <motion.span
                className="absolute -bottom-1 left-0 h-[0.18em] w-full origin-left rounded-full bg-gold"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: delay + 0.35 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
            )}
          </span>
        );
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={reduce ? false : { y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {inner}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </span>
  );
}
