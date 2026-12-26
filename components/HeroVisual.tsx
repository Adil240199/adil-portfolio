"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import type { Strings } from "../app/i18n";

/**
 * Hero visual (light glass reference, built in code — no stock photo):
 * a frosted-glass laptop showing a light dashboard with the words
 * BUILD / AUTOMATE / INTEGRATE, a soft blue orbit ring, pale blue glow
 * behind it, and three floating glass chips for the core services.
 * Gentle mouse parallax on fine-pointer desktops.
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
      className={`glass absolute z-20 flex max-w-[240px] items-center gap-2.5 rounded-2xl px-3 py-2.5 animate-float sm:max-w-none sm:gap-3 sm:px-4 sm:py-3 ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2B7FFF] to-[#1F6FEB] text-white shadow-[0_10px_22px_-10px_rgba(31,111,235,0.9)] sm:h-10 sm:w-10">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {paths[icon]}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-bold leading-tight text-ink sm:text-sm">{title}</span>
        <span className="block text-[11px] leading-snug text-slate sm:text-xs">{text}</span>
      </span>
    </div>
  );
}

export default function HeroVisual({ strings }: { strings: Strings["heroVisual"] }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });
  const laptopX = useTransform(sx, (v) => v * 10);
  const laptopY = useTransform(sy, (v) => v * 8);
  const glowX = useTransform(sx, (v) => v * -16);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }

  return (
    <div className="relative mx-auto w-full max-w-[560px]" role="img" aria-label={strings.ariaLabel} onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      {/* Pale blue glow behind the laptop */}
      <motion.div
        className="absolute -right-8 -top-10 h-72 w-72 rounded-full opacity-80 blur-2xl"
        style={{ x: reduce ? 0 : glowX, background: "radial-gradient(circle at 35% 30%, #BFE0FF 0%, #6FB1FF 48%, rgba(234,243,254,0) 78%)" }}
        aria-hidden="true"
      />
      <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-[#BFE0FF]/70 blur-3xl" aria-hidden="true" />

      {/* Orbit ring */}
      <svg viewBox="0 0 560 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <ellipse cx="280" cy="230" rx="255" ry="95" fill="none" stroke="url(#orbitGrad)" strokeWidth="1.5" strokeDasharray="2 6" className={reduce ? undefined : "animate-orbit"} style={{ transformOrigin: "280px 230px" }} />
        <defs>
          <linearGradient id="orbitGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2B7FFF" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#2B7FFF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#7FB3FF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
      </svg>

      {/* Glass laptop / dashboard */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36, rotate: 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: reduce ? 0 : laptopX, y: reduce ? 0 : laptopY }}
        className="relative z-10 px-6 pt-8"
      >
        <div className="animate-float-slow">
          <div className="relative overflow-hidden rounded-[1.4rem] border border-white bg-white/80 shadow-[0_44px_90px_-34px_rgba(31,111,235,0.55)] backdrop-blur-xl" style={{ transform: "perspective(1100px) rotateX(4deg) rotateY(-7deg)" }}>
            <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: "linear-gradient(155deg, #FFFFFF 0%, #EAF3FE 52%, #CFE4FD 100%)" }}>
              {/* Dashboard chrome */}
              <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-ink/[0.06] bg-white/70 px-4 py-2.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                <span className="ml-3 flex items-center gap-1.5 text-[11px] font-black tracking-widest text-ink">
                  <span className="text-[#2B7FFF]">▲</span> ADIL
                </span>
              </div>
              {/* Soft wave inside the screen */}
              <svg viewBox="0 0 560 350" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[58%] w-full" aria-hidden="true">
                <path d="M0,190 C110,130 210,240 330,180 C440,126 500,210 560,170 L560,350 L0,350 Z" fill="rgba(120,180,255,0.28)" />
                <path d="M0,240 C130,190 240,290 370,235 C470,194 520,260 560,235 L560,350 L0,350 Z" fill="rgba(255,255,255,0.65)" />
              </svg>
              <div className={`absolute left-6 top-[30%] font-display font-black leading-[1.14] tracking-tight text-ink ${strings.screenClass}`}>
                {strings.screenWords.map((w, i) => (
                  <span key={w} className={i === 1 ? "text-gradient-lav" : undefined}>{w}{i < strings.screenWords.length - 1 && <br />}</span>
                ))}
              </div>
              {/* Mini dashboard cards */}
              <div className="absolute bottom-5 right-5 flex gap-2.5" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-16 rounded-xl border border-white bg-white/80 p-2 shadow-[0_14px_30px_-16px_rgba(31,111,235,0.55)] backdrop-blur sm:w-20">
                    <div className="h-1.5 w-8 rounded-full bg-[#2B7FFF]/70" />
                    <div className="mt-2 flex items-end gap-1">
                      {[10, 16, 12, 20].map((h, j) => (
                        <span key={j} className="w-2 rounded-sm bg-gradient-to-t from-[#2B7FFF] to-[#7FB3FF]" style={{ height: h + i * 2 }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="absolute bottom-5 left-6 h-1 w-10 rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#7FB3FF]" aria-hidden="true" />
              {/* Screen glare */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </div>
          {/* Base / keyboard deck */}
          <div className="relative mx-auto -mt-1 h-4 w-[112%] -translate-x-[5%] rounded-b-[1.2rem] border border-white bg-gradient-to-b from-white to-[#DCEBFD] shadow-[0_26px_50px_-22px_rgba(31,111,235,0.55)]" aria-hidden="true">
            <div className="mx-auto mt-1 h-1 w-24 rounded-full bg-ink/10" />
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
