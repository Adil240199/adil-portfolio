"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Kinetic headline: words reveal one by one with a rising clip mask.
 * `highlight` marks the word that gets a blue underline sweep,
 * or — with `gradientHighlight` — the blue gradient word
 * from the reference design (no underline in that case).
 *
 * Structure matters: the element observed by whileInView must be the
 * OUTER wrapper span — never transformed, never clipped. The inner word
 * span starts translated 110% down inside an overflow-hidden wrapper,
 * and that combination reports zero intersection to
 * IntersectionObserver (the translated span sits outside the wrapper's
 * clipped box), so observing the inner span directly leaves words stuck
 * invisible forever (verified: contact + services headings). The inner
 * span and the underline animate via variant propagation from the
 * observed outer wrapper instead.
 */
export default function KineticText({ text, highlight, gradientHighlight = false, className, delay = 0 }: { text: string; highlight?: string; gradientHighlight?: boolean; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  if (reduce) {
    // Reduced motion: render everything statically, no hidden states.
    return (
      <span className={className}>
        {words.map((w, i) => {
          const isHi = highlight !== undefined && w.replace(/[.,!?]/g, "") === highlight;
          return (
            <span key={i} className={`relative inline-block ${isHi && gradientHighlight ? "text-gradient-lav" : ""}`}>
              {w}
              {isHi && !gradientHighlight && (
                <span className="absolute -bottom-1 left-0 h-[0.18em] w-full rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#7FB3FF]" aria-hidden="true" />
              )}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    );
  }
  return (
    <span className={className}>
      {words.map((w, i) => {
        const isHi = highlight !== undefined && w.replace(/[.,!?]/g, "") === highlight;
        const inner = (
          <span className={`relative inline-block ${isHi && gradientHighlight ? "text-gradient-lav" : ""}`}>
            {w}
            {isHi && !gradientHighlight && (
              <motion.span
                className="absolute -bottom-1 left-0 h-[0.18em] w-full origin-left rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#7FB3FF]"
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                transition={{ duration: 0.7, delay: delay + 0.35 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
            )}
          </span>
        );
        return (
          <motion.span
            key={i}
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, visible: {} }}
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{ hidden: { y: "110%" }, visible: { y: 0 } }}
              transition={{ duration: 0.65, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {inner}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        );
      })}
    </span>
  );
}
