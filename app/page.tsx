"use client";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import HeroVisual from "../components/HeroVisual";
import ScrollProgress from "../components/ScrollProgress";
import CursorGlow from "../components/CursorGlow";
import Magnetic from "../components/Magnetic";
import KineticText from "../components/KineticText";
import Marquee from "../components/Marquee";
import ProjectVisual, { type ProjectImage } from "../components/ProjectVisual";
import { STRINGS, type Lang } from "./i18n";

const EMAIL = "adik.muhametov@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/adilzhan-mukhametov-893a842b1/";
const THREADS = "https://www.threads.net/@adik_mukhametov";

/** Structural data only — all visible text lives in app/i18n.ts, aligned by index. */
const SERVICES_BASE = [
  { n: "01", icon: "bolt", chip: "bg-[#2B7FFF]/12 text-[#1F6FEB]" },
  { n: "02", icon: "link", chip: "bg-[#38BDF8]/15 text-[#0284C7]" },
  { n: "03", icon: "code", chip: "bg-[#818CF8]/15 text-[#4F46E5]" },
] as const;

const PROJECTS_BASE = [
  { id: "01", name: "AI Business Assistant", tagTone: "bg-[#2B7FFF]/12 text-[#1F6FEB]",
    demo: "https://ai-admin-validation.onrender.com/demo",
    image: "/ai-admin-demo.webp",
    imageSrcs: ["/ai-admin-demo.webp", "/ai-admin-2.webp", "/ai-admin-3.webp"] as string[] | null,
    imagePos: "object-center" },
  { id: "02", name: "Sales Call Review", tagTone: "bg-emerald-500/12 text-emerald-700",
    demo: "https://adil240199.github.io/sales-call-review/",
    image: "/sales-call-review.webp",
    imageSrcs: ["/sales-call-review.webp", "/sales-call-review-2.webp", "/sales-call-review-3.webp"] as string[] | null,
    imagePos: "object-top" },
  { id: "03", name: "On the Line — Voice Operator", tagTone: "bg-fuchsia-500/12 text-fuchsia-700",
    demo: "https://adil240199.github.io/voice-operator-demo/",
    image: "/voice-operator.webp",
    imageSrcs: ["/voice-operator.webp", "/voice-operator-2.webp", "/voice-operator-3.webp"] as string[] | null,
    imagePos: "object-top" },
  { id: "04", name: "Primary Docs Review", tagTone: "bg-lime-500/15 text-lime-700",
    demo: "https://adil240199.github.io/primary-docs/",
    image: "/primary-docs.webp",
    imageSrcs: ["/primary-docs.webp", "/primary-docs-2.webp", "/primary-docs-3.webp"] as string[] | null,
    imagePos: "object-top" },
  { id: "05", name: "School English LMS", tagTone: "bg-sky-500/12 text-sky-700",
    demo: "https://school-raymea.vercel.app/",
    image: "/lms-dashboard.webp",
    imageSrcs: ["/lms-dashboard.webp", "/lms-2.webp", "/lms-3.webp"] as string[] | null,
    imagePos: "object-center" },
  { id: "06", name: "Kancelaria Hasso", tagTone: "bg-amber-500/15 text-amber-700",
    demo: "https://kancelariahasso.pl/",
    image: "/kancelaria-hasso.webp", imageSrcs: null as string[] | null, imagePos: "object-top" },
];

const STEP_NUMBERS = ["01", "02", "03", "04"];

const TECH_ITEMS: string[][] = [
  ["React", "Next.js", "TypeScript", "JavaScript"],
  ["Node.js", "Express", "Python", "Django"],
  ["PostgreSQL", "MongoDB"],
  ["REST APIs", "AI integrations", "Git", "GitHub"],
];

const NAV_IDS = ["top", "projects", "services", "process", "about"];

const HERO_THUMBS = ["/ai-admin-demo.webp", "/lms-dashboard.webp", "/kancelaria-hasso.webp"];

const LANG_KEY = "adil-lang";

function ServiceIcon({ kind }: { kind: "bolt" | "link" | "code" }) {
  const paths: Record<string, JSX.Element> = {
    bolt: <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" fill="currentColor" stroke="none" />,
    link: <path d="M13.19 8.69a4.5 4.5 0 0 1 1.24 7.24l-4.5 4.5a4.5 4.5 0 0 1-6.36-6.36l1.76-1.76m13.35-.62 1.76-1.76a4.5 4.5 0 0 0-6.37-6.36l-4.5 4.5a4.5 4.5 0 0 0 1.24 7.24" />,
    code: <path d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}

function Eyebrow({ children, index }: { children: string; index?: string }) {
  return (
    <p className="flex items-center gap-3 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] text-[#1F6FEB] sm:text-xs sm:tracking-[0.22em]">
      {index && <span className="hidden font-display tracking-normal text-slate min-[480px]:inline">({index})</span>}
      <span className="h-[2px] w-8 shrink-0 rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#7FB3FF]" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Magazine section header: indexed eyebrow, hairline rule, meta note. */
function SectionMeta({ left, right }: { left: string; right: string }) {
  return (
    <div className="mb-10 flex items-center gap-5 text-[10px] font-bold uppercase tracking-[0.22em] text-slate sm:mb-14 sm:text-xs" aria-hidden="true">
      <span className="whitespace-nowrap">{left}</span>
      <span className="rule flex-1" />
      <span className="whitespace-nowrap">{right}</span>
    </div>
  );
}

export default function Home() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
  const [activeStep, setActiveStep] = useState(0);
  const [activeSection, setActiveSection] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  // English by default (also the static HTML); stored choice applies after mount.
  const [lang, setLang] = useState<Lang>("en");
  const t = STRINGS[lang];

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LANG_KEY);
      if (stored === "ru" || stored === "en") setLang(stored);
    } catch { /* storage unavailable — stay with English */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const switchLang = (next: Lang) => {
    setLang(next);
    try { window.localStorage.setItem(LANG_KEY, next); } catch { /* ignore */ }
  };

  // Mobile menu: close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Scroll-driven process timeline: the fill line and active step follow the scroll.
  const { scrollYProgress: processProgress } = useScroll({ target: processRef, offset: ["start 0.8", "end 0.55"] });
  const processFill = useSpring(processProgress, { stiffness: 120, damping: 25 });
  useMotionValueEvent(processProgress, "change", (v) => {
    setActiveStep(Math.min(STEP_NUMBERS.length - 1, Math.max(0, Math.floor(v * STEP_NUMBERS.length))));
  });

  // Nav active state via IntersectionObserver.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    NAV_IDS.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-ink">
      <ScrollProgress />
      <CursorGlow />
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink shadow-lg">{t.skipToProjects}</a>

      {/* Header — dark pill nav (reference) */}
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/65 shadow-[0_10px_40px_-24px_rgba(31,111,235,0.45)] backdrop-blur-xl">
        <nav className="mx-auto flex max-w-shell items-center justify-between gap-4 px-5 py-3.5 md:px-8" aria-label={t.navAria}>
          <a href="#top" className="flex min-h-[44px] items-center gap-2.5 font-display text-xl font-black tracking-tight">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-ink" fill="currentColor" aria-hidden="true"><path d="M12 3 22 20h-4.6L12 9.8 6.6 20H2L12 3Z" /><path d="M12 15.5 15.5 20h-7L12 15.5Z" fill="#2B7FFF" /></svg>
            ADIL
          </a>
          <ul className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/60 p-1 text-sm font-medium shadow-[0_8px_28px_-16px_rgba(31,111,235,0.5)] lg:flex">
            {NAV_IDS.map((id, i) => (
              <li key={id}>
                <a href={`#${id}`} className={`relative block rounded-full px-4 py-1.5 transition ${activeSection === id ? "bg-white text-ink shadow-[0_6px_18px_-8px_rgba(31,111,235,0.55)]" : "text-slate hover:text-ink"}`}>
                  {t.nav[i]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Language switcher — EN default, choice persisted */}
            <div className="flex items-center rounded-full border border-white/80 bg-white/60 p-1 shadow-[0_8px_28px_-16px_rgba(31,111,235,0.5)]" role="group" aria-label={t.languageAria}>
              {(["en", "ru"] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLang(l)}
                  aria-pressed={lang === l}
                  className={`relative flex min-h-[44px] items-center rounded-full px-3 text-xs font-bold uppercase tracking-wide transition-colors lg:min-h-[36px] ${lang === l ? "text-white" : "text-slate hover:text-ink"}`}
                >
                  {lang === l && (
                    <motion.span
                      layoutId="lang-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] shadow-[0_8px_20px_-8px_rgba(31,111,235,0.8)]"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{l}</span>
                </button>
              ))}
            </div>
            <span className="hidden items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3.5 py-2 text-xs font-semibold text-ink/80 md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot" aria-hidden="true" />
              {t.available}
            </span>
            <Magnetic className="hidden lg:inline-block"><a href="#contact" className="inline-block min-h-[44px] whitespace-nowrap rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-5 py-2.5 text-sm font-bold leading-[24px] text-white shadow-[0_14px_30px_-12px_rgba(31,111,235,0.8)] transition hover:brightness-110">{t.letsTalk}</a></Magnetic>
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/70 text-ink shadow-[0_8px_24px_-14px_rgba(31,111,235,0.6)] transition hover:bg-white lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {/* Bars morph into an X */}
              <span className="relative block h-[14px] w-5" aria-hidden="true">
                <span className={`absolute left-0 top-0 h-[2px] w-full rounded-full bg-current ${reduce ? "" : "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"} ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[6px] h-[2px] w-full rounded-full bg-current ${reduce ? "" : "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"} ${menuOpen ? "scale-x-0 opacity-0" : ""}`} />
                <span className={`absolute left-0 top-[12px] h-[2px] w-full rounded-full bg-current ${reduce ? "" : "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"} ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              className="overflow-hidden border-t border-white/70 bg-white/85 backdrop-blur-xl lg:hidden"
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="px-5 pb-6 pt-2"
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: { transition: { staggerChildren: reduce ? 0 : 0.045, delayChildren: reduce ? 0 : 0.05 } },
                  closed: { transition: { staggerChildren: 0 } },
                }}
              >
                <ul className="divide-y divide-ink/[0.06]">
                  {NAV_IDS.map((id, i) => (
                    <motion.li
                      key={id}
                      variants={{
                        open: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] } },
                        closed: { opacity: 0, y: reduce ? 0 : -8, transition: { duration: reduce ? 0 : 0.15 } },
                      }}
                    >
                      <a href={`#${id}`} onClick={() => setMenuOpen(false)} className={`flex min-h-[48px] items-center justify-between py-3 text-base font-semibold ${activeSection === id ? "text-ink" : "text-slate"}`}>
                        {t.nav[i]}
                        <span aria-hidden="true" className="text-[#2B7FFF]">→</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <motion.div
                  variants={{
                    open: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] } },
                    closed: { opacity: 0, y: reduce ? 0 : -8, transition: { duration: reduce ? 0 : 0.15 } },
                  }}
                >
                  <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-6 py-3 font-bold text-white shadow-[0_14px_30px_-12px_rgba(31,111,235,0.8)] transition hover:brightness-110">{t.letsTalk}</a>
                  <p className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-ink/80">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot" aria-hidden="true" />
                    {t.available}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* A — HERO */}
      <main id="top">
        <section ref={heroRef} className="relative overflow-hidden" aria-labelledby="hero-heading">
          {/* Soft blue light waves (reference) */}
          <div className="hero-waves animate-wave pointer-events-none absolute inset-0" aria-hidden="true" />
          <svg viewBox="0 0 1440 700" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] w-full" aria-hidden="true">
            <path d="M0,470 C240,380 420,560 720,470 C1020,380 1200,540 1440,440 L1440,700 L0,700 Z" fill="rgba(120,180,255,0.16)" />
            <path d="M0,540 C260,460 480,620 760,540 C1040,460 1220,600 1440,520 L1440,700 L0,700 Z" fill="rgba(255,255,255,0.45)" />
            <path d="M0,430 C300,340 560,520 900,420 C1150,348 1300,470 1440,410" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
          </svg>
          {/* Giant outlined wordmark — editorial background layer */}
          <motion.p
            style={{ y: reduce ? 0 : heroY }}
            className="text-outline pointer-events-none absolute -right-[0.08em] top-2 select-none font-display text-[34vw] font-black leading-[0.8] tracking-tighter lg:text-[21rem]"
            aria-hidden="true"
          >
            ADIL
          </motion.p>
          <motion.div style={{ y: heroY, opacity: reduce ? 1 : heroOpacity }} className="relative mx-auto grid max-w-shell gap-10 px-5 pb-16 pt-12 sm:gap-12 md:px-8 lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-24">
            <div className="relative z-10 min-w-0 lg:col-span-7">
              <Eyebrow index={t.heroEyebrowIndex}>{t.heroEyebrow}</Eyebrow>
              <h1 id="hero-heading" className="mt-7 font-display text-[clamp(2.6rem,11vw,3.4rem)] font-extrabold leading-[1.0] tracking-tight sm:text-7xl xl:text-[5.4rem]">
                <KineticText text={t.heroHeadline} highlight={t.heroHighlight} gradientHighlight delay={0.4} />
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                {t.heroSub}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Magnetic className="w-full sm:w-auto"><a href="#projects" className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-6 py-3.5 text-center font-bold text-white shadow-[0_18px_38px_-14px_rgba(31,111,235,0.85)] transition hover:brightness-110 sm:w-auto">{t.exploreProjects}</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href="#contact" className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/90 bg-white/65 px-6 py-3.5 text-center font-semibold text-ink shadow-[0_14px_34px_-18px_rgba(31,111,235,0.6)] backdrop-blur transition hover:bg-white sm:w-auto">{t.workTogether} <span aria-hidden="true">💬</span></a></Magnetic>
              </div>
              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {HERO_THUMBS.map((src, i) => (
                    <img key={src} src={src} alt={t.heroThumbAlts[i]} loading="lazy" className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-white shadow-[0_10px_24px_-10px_rgba(31,111,235,0.6)]" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{t.heroCaptionTitle}</p>
                  <p className="text-sm text-slate">{t.heroCaptionText}</p>
                </div>
              </div>
            </div>
            <div className="relative min-w-0 lg:col-span-5 lg:-ml-24 lg:mt-16">
              <HeroVisual strings={t.heroVisual} />
            </div>
          </motion.div>
          <div className="relative mx-auto max-w-shell px-5 pb-8 md:px-8" aria-hidden="true">
            <div className="flex items-center gap-5 text-[10px] font-bold uppercase tracking-[0.22em] text-slate sm:text-xs">
              <span className="whitespace-nowrap">{t.selectedWork}</span>
              <span className="rule flex-1" />
              <span className="whitespace-nowrap">{t.scroll}</span>
            </div>
          </div>
        </section>

        {/* Kinetic marquee strip */}
        <Marquee items={t.marquee} />

        {/* B — WHAT I DO */}
        <section id="services" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 sm:py-24 md:px-8 lg:py-32" aria-labelledby="services-heading">
          <SectionMeta left={t.servicesMeta[0]} right={t.servicesMeta[1]} />
          <Reveal><Eyebrow index="01">{t.servicesEyebrow}</Eyebrow>
          <h2 id="services-heading" className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
            <KineticText text={t.servicesHeadline} highlight={t.servicesHighlight} />
          </h2></Reveal>
          <div className="mt-14 grid gap-5 pb-10 lg:grid-cols-3">
            {SERVICES_BASE.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} variant="scale" className={`h-full ${i === 1 ? "lg:translate-y-10" : ""}`}>
                <article className="glass group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-white hover:shadow-[0_34px_70px_-30px_rgba(31,111,235,0.55)] sm:p-8">
                  <span className="text-outline-faint pointer-events-none absolute -right-2 -top-4 select-none font-display text-[6.5rem] font-black leading-none" aria-hidden="true">{s.n}</span>
                  <div className="relative flex items-center justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${s.chip}`}>
                      <ServiceIcon kind={s.icon} />
                    </span>
                    <span className="font-display text-sm font-bold text-slate">({s.n})</span>
                  </div>
                  <h3 className="relative mt-6 font-display text-[1.7rem] font-bold leading-snug">{t.services[i].title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-slate">{t.services[i].text}</p>
                  <ul className="relative mt-6 space-y-2.5 border-t border-ink/[0.07] pt-5 text-sm font-medium text-ink/80">
                    {t.services[i].points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-[#2B7FFF]">—</span>{p}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Website audit — compact offer */}
          <Reveal delay={0.1} className="mt-6">
            <div className="glass relative flex flex-col gap-4 overflow-hidden rounded-[1.75rem] p-7 sm:flex-row sm:items-center sm:justify-between md:p-10">
              <span className="font-serifit pointer-events-none absolute -right-3 -top-8 select-none text-[7rem] leading-none text-[#2B7FFF]/[0.08]" aria-hidden="true">{t.auditWatermark}</span>
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F6FEB]">{t.auditLabel}</p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug sm:text-3xl">{t.auditTitle}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">{t.auditText}</p>
              </div>
              <Magnetic className="w-full sm:w-auto"><a href="#contact" className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-6 py-3 text-center text-sm font-bold text-white shadow-[0_16px_34px_-14px_rgba(31,111,235,0.85)] transition hover:brightness-110 sm:inline-flex sm:w-auto">{t.auditButton}</a></Magnetic>
            </div>
          </Reveal>
        </section>

        {/* C — PROJECTS */}
        <section id="projects" className="scroll-mt-24 border-t border-white/70 bg-white/35 py-20 sm:py-24 lg:py-32" aria-labelledby="projects-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <SectionMeta left={t.projectsMeta[0]} right={t.projectsMeta[1]} />
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal variant="clip"><Eyebrow index="02">{t.projectsEyebrow}</Eyebrow>
              <h2 id="projects-heading" className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
                <KineticText text={t.projectsHeadline} highlight={t.projectsHighlight} />
              </h2></Reveal>
              <Reveal delay={0.1}><p className="max-w-sm text-sm leading-relaxed text-slate">{t.projectsIntro}</p></Reveal>
            </div>
            <div className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {PROJECTS_BASE.map((base, i) => {
                const p = { ...base, ...t.projects[i] };
                const images: ProjectImage[] | null = base.imageSrcs
                  ? base.imageSrcs.map((src, j) => ({ src, alt: p.imageAlts?.[j] ?? p.imageAlt }))
                  : null;
                const featured = i === 0;
                return (
                <Reveal key={p.id} delay={(i % 3) * 0.07} variant="scale" className={`h-full ${featured ? "lg:col-span-2" : ""}`}>
                  <article className={`project-card glass group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-all duration-300 hover:-translate-y-1.5 hover:border-white hover:shadow-[0_36px_75px_-32px_rgba(31,111,235,0.55)] ${featured ? "lg:flex-row" : ""}`}>
                    {p.image ? (
                      <div className={`relative ${featured ? "flex items-center bg-gradient-to-br from-[#2B7FFF]/[0.10] via-transparent to-[#7FB3FF]/[0.14] p-4 sm:p-5 lg:order-2 lg:w-[54%] lg:shrink-0 lg:p-6" : ""}`}>
                        <ProjectVisual images={images ?? [{ src: p.image, alt: p.imageAlt }]} imagePos={p.imagePos} className={featured ? "w-full shadow-[0_30px_65px_-26px_rgba(31,111,235,0.55)]" : ""} />
                        <span className="text-outline pointer-events-none absolute -bottom-3 right-4 z-10 select-none font-display text-7xl font-black leading-none" aria-hidden="true">{p.id}</span>
                      </div>
                    ) : (
                      <div className="relative bg-white/70 p-6 pb-8">
                        <p className="font-display text-lg font-bold">{p.name}</p>
                        <p className="mt-1 text-sm text-slate">{t.projectPreview(p.tag)}</p>
                        <div className="mt-4 flex gap-2" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-[#2B7FFF] animate-pulse-dot" /><span className="h-2 w-2 rounded-full bg-[#7FB3FF]" /><span className="h-2 w-2 rounded-full bg-ink/25" /></div>
                        <span className="text-outline pointer-events-none absolute -bottom-3 right-4 select-none font-display text-7xl font-black leading-none" aria-hidden="true">{p.id}</span>
                      </div>
                    )}
                    <div className={`flex flex-1 flex-col p-6 sm:p-7 ${featured ? "lg:order-1 lg:justify-center lg:p-10" : ""}`}>
                      <div className="flex items-center justify-between">
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.tagTone}`}>{p.tag}</span>
                        <span className="font-display text-sm font-bold text-slate">({p.id})</span>
                      </div>
                      <h3 className={`mt-4 font-display font-bold leading-[1.08] tracking-tight transition-colors group-hover:text-[#1F6FEB] ${featured ? "text-3xl sm:text-4xl" : "text-[1.7rem]"}`}>{p.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate">{p.desc}</p>
                      <ul className="mb-6 mt-5 flex flex-wrap gap-2" aria-label={t.technologiesAria}>
                        {p.tech.map((t) => <li key={t} className="rounded-full border border-ink/10 bg-white/60 px-3 py-1 text-xs font-semibold text-ink/75 transition hover:border-[#2B7FFF]/50 hover:text-ink">{t}</li>)}
                      </ul>
                      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-ink/[0.07] pt-5">
                        {p.demo ? <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(31,111,235,0.8)] transition hover:brightness-110">{p.demoLabel} <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">↗</span></a> : <span className="inline-flex min-h-[44px] items-center rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-slate">{t.liveLinkSoon}</span>}
                      </div>
                      {p.demoNote && <p className="mt-3 text-xs text-slate">{p.demoNote}</p>}
                    </div>
                  </article>
                </Reveal>
                );
              })}
              {/* CTA tile balances the last row (6 projects + wide CTA = even grid) */}
              <Reveal delay={0.14} variant="scale" className="h-full xl:col-span-2">
                <a href="#contact" className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/90 bg-gradient-to-br from-white/85 via-[#EAF3FE]/90 to-[#CFE4FD]/90 p-7 shadow-[0_28px_65px_-30px_rgba(31,111,235,0.55)] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-white sm:p-8">
                  <span className="font-serifit pointer-events-none absolute -right-2 top-2 select-none text-[6rem] leading-none text-[#2B7FFF]/[0.10]" aria-hidden="true">{t.ctaWatermark}</span>
                  <span className="relative text-xs font-bold uppercase tracking-[0.22em] text-[#1F6FEB]">{t.ctaLabel}</span>
                  <span className="relative">
                    <span className="block font-display text-3xl font-extrabold leading-[1.05] tracking-tight">{t.ctaHeadlinePre}<span className="text-gradient-lav">{t.ctaHeadlineHi}</span></span>
                    <span className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(31,111,235,0.8)] transition group-hover:brightness-110">{t.letsTalk}</span>
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* D — HOW I WORK: scroll-driven timeline */}
        <section id="process" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 sm:py-24 md:px-8 lg:py-32" aria-labelledby="process-heading">
          <SectionMeta left={t.processMeta[0]} right={t.processMeta[1]} />
          <Reveal><Eyebrow index="03">{t.processEyebrow}</Eyebrow>
          <h2 id="process-heading" className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
            <KineticText text={t.processHeadline} highlight={t.processHighlight} />
          </h2>
          <p className="mt-4 max-w-xl text-slate">{t.processSub}</p></Reveal>
          <div ref={processRef} className="mt-14 grid gap-8 lg:grid-cols-12">
            <ol className="relative space-y-2 lg:col-span-5">
              <div className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-ink/10" aria-hidden="true" />
              <motion.div className="absolute left-[27px] top-6 w-0.5 origin-top bg-gradient-to-b from-[#2B7FFF] to-[#7FB3FF]" style={{ scaleY: processFill, height: "calc(100% - 3rem)" }} aria-hidden="true" />
              {STEP_NUMBERS.map((n, i) => (
                <li key={n} className="relative">
                  <button onClick={() => setActiveStep(i)} aria-current={activeStep === i}
                    className={`flex w-full items-start gap-4 rounded-2xl p-3 text-left transition ${activeStep === i ? "bg-white/75 shadow-[0_18px_42px_-22px_rgba(31,111,235,0.55)]" : "hover:bg-white/50"}`}>
                    <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-sm font-black transition-all duration-300 ${activeStep === i ? "bg-gradient-to-br from-[#2B7FFF] to-[#1F6FEB] text-white scale-110 shadow-[0_14px_30px_-12px_rgba(31,111,235,0.85)]" : "bg-white/70 text-slate border border-white"}`}>{n}</span>
                    <span className="pt-2">
                      <span className={`block font-display text-xl font-bold transition ${activeStep === i ? "text-ink" : "text-slate"}`}>{t.steps[i].title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate">{t.steps[i].text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-7">
              <div className="glass relative h-full min-h-[16rem] overflow-hidden rounded-[1.75rem] p-6 sm:p-8 md:p-10">
                <div className="absolute left-0 top-0 h-1 bg-gradient-to-r from-[#2B7FFF] to-[#7FB3FF] transition-all duration-500" style={{ width: `${((activeStep + 1) / STEP_NUMBERS.length) * 100}%` }} aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.div key={activeStep} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <p className="text-outline pointer-events-none select-none font-display text-[7rem] font-black leading-[0.85] sm:text-[9rem]" aria-hidden="true">{STEP_NUMBERS[activeStep]}</p>
                    <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{t.steps[activeStep].title}</h3>
                    <p className="mt-3 max-w-xl text-lg text-slate">{t.steps[activeStep].text}</p>
                    <p className="mt-6 text-sm font-medium text-slate">{t.stepOf(activeStep + 1, STEP_NUMBERS.length)}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* E — TECHNOLOGY */}
        <section id="tech" className="scroll-mt-24 border-t border-white/70 bg-white/35 py-20 sm:py-24 lg:py-32" aria-labelledby="tech-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <SectionMeta left={t.techMeta[0]} right={t.techMeta[1]} />
            <Reveal variant="clip"><Eyebrow index="04">{t.techEyebrow}</Eyebrow>
            <h2 id="tech-heading" className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              <KineticText text={t.techHeadline} highlight={t.techHighlight} />
            </h2></Reveal>
            {/* Editorial index rows instead of uniform cards */}
            <div className="mt-14 border-t border-ink/10">
              {TECH_ITEMS.map((items, gi) => (
                <Reveal key={gi} delay={gi * 0.06}>
                  <div className="group grid gap-3 border-b border-ink/10 py-7 transition-colors hover:bg-white/45 sm:py-8 lg:grid-cols-12 lg:items-baseline lg:gap-6">
                    <h3 className="flex items-baseline gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#1F6FEB] lg:col-span-3">
                      <span className="font-display tracking-normal text-slate">(0{gi + 1})</span>{t.techGroups[gi]}
                    </h3>
                    <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2 lg:col-span-9" aria-label={t.techGroupAria(t.techGroups[gi])}>
                      {items.map((item, ti) => (
                        <li key={item} className="flex items-baseline gap-4">
                          <span className="font-display text-2xl font-bold tracking-tight text-ink/85 transition hover:text-[#1F6FEB] sm:text-3xl lg:text-4xl">{item}</span>
                          {ti < items.length - 1 && <span className="text-sm text-[#2B7FFF]" aria-hidden="true">✦</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* F — ABOUT */}
        <section id="about" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 sm:py-24 md:px-8 lg:py-32" aria-labelledby="about-heading">
          <SectionMeta left={t.aboutMeta[0]} right={t.aboutMeta[1]} />
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <figure className="relative">
                <div className="pointer-events-none absolute -left-4 -top-4 h-full w-full rounded-[1.75rem] border border-[#2B7FFF]/30" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-white shadow-[0_30px_65px_-28px_rgba(31,111,235,0.5)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/about-work.webp" alt={t.aboutImgAlt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:aspect-[4/5]" />
                </div>
                <figcaption className="mt-4 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-slate">
                  <span className="whitespace-nowrap">Fig. 01</span>
                  <span className="rule flex-1" aria-hidden="true" />
                  <span className="whitespace-nowrap">{t.aboutFigCaption}</span>
                </figcaption>
              </figure>
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal><Eyebrow index="05">{t.aboutEyebrow}</Eyebrow>
              <h2 id="about-heading" className="mt-5 font-display text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl">Adil<span className="text-gradient-lav">.</span></h2></Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink">
                  {t.aboutP1Pre}
                  <span className="relative inline-block">{t.aboutP1Hi}
                    <span className="absolute -bottom-1 left-0 h-[0.14em] w-full rounded-full bg-[#2B7FFF]" aria-hidden="true" />
                  </span>
                  {t.aboutP1Post}
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">{t.aboutP2}</p>
                <p className="font-serifit mt-8 max-w-2xl border-l-2 border-[#2B7FFF] pl-5 text-2xl leading-snug text-ink/90 sm:text-[1.7rem]">{t.aboutQuote}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* G — CONTACT */}
        <section id="contact" className="mx-auto max-w-shell scroll-mt-24 px-5 pb-20 sm:pb-24 md:px-8 lg:pb-32" aria-labelledby="contact-heading">
          <SectionMeta left={t.contactMeta[0]} right={t.contactMeta[1]} />
          <Reveal variant="clip">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-gradient-to-br from-white/85 via-[#EAF3FE]/90 to-[#CFE4FD]/95 px-5 shadow-[0_36px_80px_-34px_rgba(31,111,235,0.6)] backdrop-blur py-16 text-center sm:px-7 sm:py-20 md:px-12">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7FB3FF]/50 blur-[90px]" aria-hidden="true" />
              <p className="text-outline-faint pointer-events-none absolute -bottom-[0.32em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[9rem] font-black leading-none tracking-tighter sm:text-[13rem]" aria-hidden="true">ADIL</p>
              <h2 id="contact-heading" className="relative mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
                <KineticText text={t.contactHeadline} highlight={t.contactHighlight} gradientHighlight />
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-lg text-slate">{t.contactSub}</p>
              <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Magnetic className="w-full sm:w-auto"><a href={`mailto:${EMAIL}`} className="flex min-h-[52px] w-full items-center justify-center break-all rounded-full bg-gradient-to-r from-[#2B7FFF] to-[#1F6FEB] px-6 py-3 text-center text-sm font-bold text-white shadow-[0_16px_34px_-14px_rgba(31,111,235,0.85)] transition hover:brightness-110 sm:w-auto sm:text-base">{t.emailButton} — {EMAIL}</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white bg-white/60 px-6 py-3 text-center font-semibold text-ink shadow-[0_14px_34px_-18px_rgba(31,111,235,0.6)] transition hover:bg-white sm:w-auto">LinkedIn ↗</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href={THREADS} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white bg-white/60 px-6 py-3 text-center font-semibold text-ink shadow-[0_14px_34px_-18px_rgba(31,111,235,0.6)] transition hover:bg-white sm:w-auto">Threads ↗</a></Magnetic>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="overflow-hidden border-t border-white/70 pt-10">
        <p className="text-outline-faint pointer-events-none -mb-[0.24em] select-none text-center font-display text-[24vw] font-black leading-[0.8] tracking-tighter lg:text-[19rem]" aria-hidden="true">ADIL</p>
        <Reveal>
          <div className="relative mx-auto flex max-w-shell flex-wrap items-center justify-between gap-3 border-t border-white/70 bg-white/55 backdrop-blur px-5 py-6 text-sm text-slate md:px-8">
            <span>{t.footerLine}</span>
            <a href="#top" className="group inline-flex min-h-[44px] items-center font-semibold text-ink transition hover:text-[#1F6FEB]">{t.backToTop} <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">↑</span></a>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
