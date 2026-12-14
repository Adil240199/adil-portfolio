"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { Strings } from "../app/i18n";

/**
 * Hero visual (reference composition, built in code — no stock photo):
 * a laptop on a dusk gradient, its screen reading BUILD / AUTOMATE /
 * INTEGRATE, a glowing orbit ring, a soft planet glow behind it, and
 * three floating glass chips for the core services.
 */

function Chip({ icon, title, text, className, delay }: {
  icon: "bolt" | "layers" | "code";
  title: string;
  text: string;
  className: string;
  delay: string;
}) {
  const paths: Record<string, JSX.Element> = {
    bolt: <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" fill="currentColor" stroke="none" />,
    layers: <path d="m12 2 9 4.9-9 4.9-9-4.9L12 2Zm-9 9.8 9 4.9 9-4.9M3 16.9l9 4.9 9-4.9" />,
    code: <path d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />,
  };
  return (
    <div
      className={`glass absolute z-20 flex max-w-[240px] items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] animate-float sm:max-w-none sm:gap-3 sm:px-4 sm:py-3 ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet/25 text-lav sm:h-10 sm:w-10">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {paths[icon]}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-bold leading-tight text-paper sm:text-sm">{title}</span>
        <span className="block text-[11px] leading-snug text-slate sm:text-xs">{text}</span>
      </span>
    </div>
  );
}

export default function HeroVisual({ strings }: { strings: Strings["heroVisual"] }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[560px]" role="img" aria-label={strings.ariaLabel}>
      {/* Planet glow behind the laptop */}
      <div
        className="absolute -right-8 -top-10 h-72 w-72 rounded-full opacity-70 blur-2xl"
        style={{ background: "radial-gradient(circle at 35% 30%, #F0A6D8 0%, #7C5CFF 45%, #1B2340 75%)" }}
        aria-hidden="true"
      />
      <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-deepblue/40 blur-3xl" aria-hidden="true" />

      {/* Orbit ring */}
      <svg viewBox="0 0 560 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <ellipse cx="280" cy="230" rx="255" ry="95" fill="none" stroke="url(#orbitGrad)" strokeWidth="1.5" strokeDasharray="2 6" className={reduce ? undefined : "animate-orbit"} style={{ transformOrigin: "280px 230px" }} />
        <defs>
          <linearGradient id="orbitGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F0A6D8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F0A6D8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Laptop */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36, rotate: 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 px-6 pt-8"
      >
        <div className="animate-float-slow">
          {/* Screen */}
          <div className="relative overflow-hidden rounded-[1.4rem] border border-white/20 bg-[#141A30] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]" style={{ transform: "perspective(1100px) rotateX(4deg) rotateY(-7deg)" }}>
            <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: "linear-gradient(155deg, #232B52 0%, #46357E 42%, #9A63C4 74%, #F2A9D8 118%)" }}>
              {/* Dusk mountains (SVG silhouettes, no photo) */}
              <svg viewBox="0 0 560 350" className="absolute inset-x-0 bottom-0 h-[62%] w-full" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="0,350 90,150 190,290 300,110 420,300 480,190 560,320 560,350" fill="#171D42" opacity="0.9" />
                <polygon points="0,350 140,230 260,350" fill="#12162F" opacity="0.95" />
                <polygon points="300,110 330,150 300,168 272,138" fill="#F8C4E4" opacity="0.9" />
                <polygon points="90,150 112,182 90,196 70,176" fill="#F0D3F2" opacity="0.75" />
              </svg>
              <div className="absolute left-5 top-4 flex items-center gap-1.5 text-[11px] font-black tracking-widest text-white/90">
                <span className="text-gold">▲</span> ADIL
              </div>
              <div className={`absolute left-6 top-[38%] font-display font-black italic leading-[1.15] tracking-wide text-white drop-shadow-lg ${strings.screenClass}`}>
                {strings.screenWords.map((w, i) => (
                  <span key={w}>{w}{i < strings.screenWords.length - 1 && <br />}</span>
                ))}
              </div>
              <div className="absolute bottom-4 left-6 h-1 w-10 rounded-full bg-gold" aria-hidden="true" />
              {/* Screen glare */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/12 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </div>
          {/* Base / keyboard deck */}
          <div className="relative mx-auto -mt-1 h-4 w-[112%] -translate-x-[5%] rounded-b-[1.2rem] border border-white/15 bg-gradient-to-b from-[#2A3352] to-[#141A30] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)]" aria-hidden="true">
            <div className="mx-auto mt-1 h-1 w-24 rounded-full bg-white/20" />
          </div>
        </div>
      </motion.div>

      {/* Floating glass chips */}
      <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }} className="contents">
        <Chip icon="bolt" title={strings.chips[0].title} text={strings.chips[0].text} className="left-0 top-2 sm:left-0 sm:top-6" delay="0.6s" />
        <Chip icon="layers" title={strings.chips[1].title} text={strings.chips[1].text} className="right-0 top-[40%] sm:right-0 sm:top-[42%]" delay="1.8s" />
        <Chip icon="code" title={strings.chips[2].title} text={strings.chips[2].text} className="bottom-0 left-1 sm:bottom-2 sm:left-6" delay="1.1s" />
      </motion.div>
    </div>
  );
}
