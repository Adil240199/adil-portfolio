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

const EMAIL = "adik.muhametov@gmail.com";
const GITHUB = "https://github.com/Adil240199";
const LINKEDIN = "https://www.linkedin.com/in/adilzhan-mukhametov-893a842b1/";
const THREADS = "https://www.threads.net/@adik_mukhametov";

const SERVICES = [
  { n: "01", icon: "bolt", title: "AI Business Automation", text: "Automating repetitive business processes and customer communication — so the work happens even when you are busy.", points: ["Customer questions, answered", "Bookings without manual work", "Routine tasks, handled"], chip: "bg-gold/15 text-gold" },
  { n: "02", icon: "link", title: "AI Integrations", text: "Connecting AI models, APIs, CRM systems, messaging platforms and the tools a business already uses.", points: ["AI models & APIs", "CRM & messaging platforms", "Existing tools, connected"], chip: "bg-violet/20 text-lav" },
  { n: "03", icon: "code", title: "Custom Web Development", text: "Building modern web applications, dashboards and digital platforms — practical products, not templates.", points: ["Web apps & dashboards", "Multilingual & SEO-ready", "Clean, maintainable code", "Built to grow with the business"], chip: "bg-pink/15 text-pink" },
] as const;

const PROJECTS = [
  {
    id: "01", name: "AI Business Assistant", tag: "AI Automation", tagTone: "bg-violet/25 text-lav",
    desc: "An AI administrator for small and micro businesses — shown here with a barbershop example. It answers questions about services and prices, opening hours and location, books appointments, and takes everyday admin work off the team.",
    tech: ["AI assistant", "Booking flow", "Messaging channels"],
    demo: "https://ai-admin-validation.onrender.com/demo", demoLabel: "Live Demo",
    demoNote: "Demo runs on a free tier and may take a moment to wake up.",
    details: "https://www.threads.com/@adik_mukhametov/post/DguVg9QCB2j",
    image: "/adil-portfolio/ai-admin-demo.webp",
    images: null as ProjectImage[] | null,
    imageAlt: "Real screenshot of the AI Business Assistant demo: it answers questions while the team cuts hair.",
    imagePos: "object-top",
  },
  {
    id: "02", name: "Sales Call Review", tag: "Sales Analytics", tagTone: "bg-emerald-400/20 text-emerald-300",
    desc: "Every sales call is transcribed and checked against the sales script, with the reason for each refusal identified. In the evening the head of sales gets a short report: where deals were lost today, the weak script stages, and how each manager performed.",
    tech: ["Call transcripts", "Script checklist", "Evening report"],
    demo: "https://adil240199.github.io/sales-call-review/", demoLabel: "Live Demo",
    demoNote: "Demo data is fictional — it shows the scenario, not real calls.",
    details: "https://github.com/Adil240199/sales-call-review",
    image: "/adil-portfolio/sales-call-review.webp",
    images: [
      { src: "/adil-portfolio/sales-call-review.webp", alt: "Sales Call Review evening report: where deals were lost today, refusal reasons and manager scores." },
      { src: "/adil-portfolio/sales-call-review-2.webp", alt: "A single call opened: transcript with the script stages checked and scored." },
      { src: "/adil-portfolio/sales-call-review-3.webp", alt: "The sales script checklist: five mandatory stages each call is checked against." },
    ] as ProjectImage[] | null,
    imageAlt: "Sales Call Review evening report: where deals were lost today, refusal reasons and manager scores.",
    imagePos: "object-top",
  },
  {
    id: "03", name: "On the Line — Voice Operator", tag: "Voice AI", tagTone: "bg-fuchsia-400/20 text-fuchsia-300",
    desc: "A voice operator for a small delivery business: when the line is busy or the team has gone home, it answers the call, takes the order and passes it to the manager. Try the demo call yourself in the browser.",
    tech: ["Missed-call handling", "Order taking", "After-hours cover"],
    demo: "https://adil240199.github.io/voice-operator-demo/", demoLabel: "Live Demo",
    demoNote: "Browser simulation with made-up data — no real phone line is connected.",
    details: "https://github.com/Adil240199/voice-operator-demo",
    image: "/adil-portfolio/voice-operator.webp",
    images: [
      { src: "/adil-portfolio/voice-operator.webp", alt: "On the Line overview: missed calls over the last seven days and what the operator sent to the team." },
      { src: "/adil-portfolio/voice-operator-2.webp", alt: "Demo call in progress: the operator reads the order back and asks the caller to confirm it." },
      { src: "/adil-portfolio/voice-operator-3.webp", alt: "Order collected and ready to send to the manager for a final check." },
    ] as ProjectImage[] | null,
    imageAlt: "On the Line overview: missed calls over the last seven days and what the operator sent to the team.",
    imagePos: "object-top",
  },
  {
    id: "04", name: "School English LMS", tag: "Education / LMS", tagTone: "bg-sky-400/20 text-sky-300",
    desc: "A learning management system for an online English school — lessons, scheduling and a personalised learning experience. It grew from a learning project into a working product.",
    tech: ["React.js", "Node.js", "MongoDB"],
    demo: "https://school-raymea.vercel.app/", demoLabel: "Live Site",
    demoNote: null as string | null,
    details: "https://www.threads.com/@adik_mukhametov/post/DfCRXm0Dv89",
    image: "/adil-portfolio/lms-dashboard.webp",
    images: null as ProjectImage[] | null,
    imageAlt: "Real frame from the LMS walkthrough video: the course dashboard with progress tracking.",
    imagePos: "object-center",
  },
  {
    id: "05", name: "CRM Platform", tag: "CRM", tagTone: "bg-pink/20 text-pink",
    desc: "A custom CRM solution built with Django and Next.js. [Editable placeholder — add a short description, scope and links when ready. No features or results are claimed here.]",
    tech: ["Django", "Next.js"],
    demo: null as string | null, demoLabel: "Live Demo",
    demoNote: null as string | null,
    details: null as string | null,
    image: null as string | null,
    images: null as ProjectImage[] | null,
    imageAlt: "",
    imagePos: "object-center",
  },
  {
    id: "06", name: "Kancelaria Hasso", tag: "Law firm website", tagTone: "bg-gold/20 text-gold",
    desc: "Website for a law firm. My role: UI/UX, page structure and the visual part of the interface.",
    tech: ["UI/UX", "Page structure", "Visual design"],
    demo: "https://kancelariahasso.pl/", demoLabel: "Live Site",
    demoNote: null as string | null,
    details: "https://www.threads.com/@adik_mukhametov/post/DguUY9aiDEU",
    image: "/adil-portfolio/kancelaria-hasso.webp",
    images: null as ProjectImage[] | null,
    imageAlt: "Case-study poster for the Kancelaria Hasso website: desktop and mobile screens, palette and services.",
    imagePos: "object-top",
  },
];

const STEPS = [
  { n: "01", title: "Understand", text: "Understand the business and its challenges." },
  { n: "02", title: "Design", text: "Define the right digital solution." },
  { n: "03", title: "Build", text: "Develop and integrate the system." },
  { n: "04", title: "Launch", text: "Deploy, test and improve." },
];

const TECH: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "Django"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB"] },
  { group: "Other", items: ["REST APIs", "AI integrations", "Git", "GitHub"] },
];

const NAV = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
];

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

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] text-pink sm:text-xs sm:tracking-[0.22em]">
      <span className="h-[2px] w-8 shrink-0 rounded-full bg-pink" aria-hidden="true" />
      {children}
    </p>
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
    setActiveStep(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  // Nav active state via IntersectionObserver.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-paper">
      <ScrollProgress />
      <CursorGlow />
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to projects</a>

      {/* Header — dark pill nav (reference) */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-shell items-center justify-between gap-4 px-5 py-3.5 md:px-8" aria-label="Main navigation">
          <a href="#top" className="flex min-h-[44px] items-center gap-2.5 font-display text-xl font-black tracking-tight">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-paper" fill="currentColor" aria-hidden="true"><path d="M12 3 22 20h-4.6L12 9.8 6.6 20H2L12 3Z" /><path d="M12 15.5 15.5 20h-7L12 15.5Z" fill="#EDB35B" /></svg>
            ADIL
          </a>
          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm font-medium lg:flex">
            {NAV.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={`relative block rounded-full px-4 py-1.5 transition ${activeSection === id ? "bg-white/10 text-paper" : "text-slate hover:text-paper"}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-paper/85 md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
              Available for projects
            </span>
            <Magnetic className="hidden lg:inline-block"><a href="#contact" className="inline-block min-h-[44px] rounded-full bg-white px-5 py-2.5 text-sm font-bold leading-[24px] text-ink transition hover:bg-pink hover:text-ink">Let&apos;s Talk ↗</a></Magnetic>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-paper transition hover:bg-white/10 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div id="mobile-menu" className="border-t border-white/[0.07] bg-ink/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
            <ul className="divide-y divide-white/[0.06]">
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setMenuOpen(false)} className={`flex min-h-[48px] items-center justify-between py-3 text-base font-semibold ${activeSection === id ? "text-paper" : "text-slate"}`}>
                    {label}
                    <span aria-hidden="true" className="text-gold">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-white px-6 py-3 font-bold text-ink transition hover:bg-pink">Let&apos;s Talk ↗</a>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-paper/85">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
              Available for projects
            </p>
          </div>
        )}
      </header>

      {/* A — HERO */}
      <main id="top">
        <section ref={heroRef} className="relative overflow-hidden" aria-labelledby="hero-heading">
          {/* Dusk glows */}
          <div className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-violet/25 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-40 top-64 h-96 w-96 rounded-full bg-pink/10 blur-[110px]" aria-hidden="true" />
          <div className="pointer-events-none absolute right-1/3 top-0 h-64 w-64 rounded-full bg-deepblue/30 blur-[100px]" aria-hidden="true" />
          <motion.div style={{ y: heroY, opacity: reduce ? 1 : heroOpacity }} className="relative mx-auto grid max-w-shell gap-10 px-5 pb-16 pt-10 sm:gap-12 md:px-8 lg:grid-cols-12 lg:items-center lg:pb-20 lg:pt-16">
            <div className="min-w-0 lg:col-span-6">
              <Eyebrow>AI Automation &amp; Full-Stack Development</Eyebrow>
              <h1 id="hero-heading" className="mt-6 font-display text-[clamp(2.35rem,10.5vw,2.9rem)] font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-[4.3rem]">
                <KineticText text="Turning ideas into intelligent digital solutions." highlight="intelligent" gradientHighlight delay={0.4} />
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                I build AI-powered automations, smart integrations and digital products that help businesses work smarter.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Magnetic className="w-full sm:w-auto"><a href="#projects" className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-center font-bold text-ink transition hover:bg-pink sm:w-auto">Explore Projects ↗</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href="#contact" className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-center font-semibold text-paper transition hover:border-white hover:bg-white/10 sm:w-auto">Let&apos;s Work Together <span aria-hidden="true">💬</span></a></Magnetic>
              </div>
              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[
                    { src: "/adil-portfolio/ai-admin-demo.webp", alt: "AI Business Assistant demo" },
                    { src: "/adil-portfolio/lms-dashboard.webp", alt: "School English LMS dashboard" },
                    { src: "/adil-portfolio/kancelaria-hasso.webp", alt: "Kancelaria Hasso website" },
                  ].map((t) => (
                    <img key={t.src} src={t.src} alt={t.alt} loading="lazy" className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-ink" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-paper">AI · CRM · LMS · Automation</p>
                  <p className="text-sm text-slate">Real projects. Practical results.</p>
                </div>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <HeroVisual />
            </div>
          </motion.div>
        </section>

        {/* Kinetic marquee strip */}
        <Marquee />

        {/* B — WHAT I DO */}
        <section id="services" className="mx-auto max-w-shell scroll-mt-24 px-5 py-16 sm:py-20 md:px-8 lg:py-24" aria-labelledby="services-heading">
          <Reveal><Eyebrow>What I Do</Eyebrow>
          <h2 id="services-heading" className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            <KineticText text="Practical automation, not technology for its own sake." highlight="automation" />
          </h2></Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} variant="scale" className="h-full">
                <article className="glass group flex h-full flex-col rounded-[1.75rem] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.8)]">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${s.chip}`}>
                      <ServiceIcon kind={s.icon} />
                    </span>
                    <span className="font-display text-sm font-bold text-slate">{s.n}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-sm font-medium text-paper/85">
                    {s.points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-gold">—</span>{p}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Website audit — compact offer */}
          <Reveal delay={0.1} className="mt-6">
            <div className="glass flex flex-col gap-4 rounded-[1.75rem] p-7 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Website Audit</p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug">Is your website losing enquiries?</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">I check speed, the mobile version and the path to an enquiry — find what stops people contacting you, and fix it.</p>
              </div>
              <Magnetic className="w-full sm:w-auto"><a href="#contact" className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-gold px-6 py-3 text-center text-sm font-bold text-ink transition hover:brightness-110 sm:inline-flex sm:w-auto">Request an Audit</a></Magnetic>
            </div>
          </Reveal>
        </section>

        {/* C — PROJECTS */}
        <section id="projects" className="scroll-mt-24 border-t border-white/[0.06] bg-night/60 py-16 sm:py-20 lg:py-24" aria-labelledby="projects-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal variant="clip"><Eyebrow>Selected Projects</Eyebrow>
              <h2 id="projects-heading" className="mt-4 max-w-xl font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl md:text-5xl">
                <KineticText text="Real products solving business tasks." highlight="business" />
              </h2></Reveal>
              <Reveal delay={0.1}><p className="max-w-sm text-sm leading-relaxed text-slate">No invented results or testimonials — each project is shown as it is, with a live link where one exists.</p></Reveal>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.07} variant="scale" className="h-full">
                  <article className="glass group flex h-full flex-col rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_30px_70px_-28px_rgba(0,0,0,0.85)]">
                    <div className="flex items-center justify-between">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.tagTone}`}>{p.tag}</span>
                      <span className="font-display text-sm font-bold text-slate">{p.id}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold leading-snug transition-colors group-hover:text-lav">{p.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">{p.desc}</p>
                    {p.image ? (
                      <ProjectVisual images={p.images ?? [{ src: p.image, alt: p.imageAlt }]} imagePos={p.imagePos} />
                    ) : (
                      <div className="mt-5 rounded-2xl border border-white/10 bg-ink p-5">
                        <p className="font-display text-lg font-bold">{p.name}</p>
                        <p className="mt-1 text-sm text-slate">Preview — {p.tag}. Open the live link to try it.</p>
                        <div className="mt-4 flex gap-2" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-gold animate-pulse-dot" /><span className="h-2 w-2 rounded-full bg-violet" /><span className="h-2 w-2 rounded-full bg-white/50" /></div>
                      </div>
                    )}
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {p.tech.map((t) => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-paper/80 transition hover:border-white/40 hover:text-paper">{t}</li>)}
                    </ul>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {p.demo ? <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-pink">{p.demoLabel} <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">↗</span></a> : <span className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-slate">Live link — to be added</span>}
                      {p.details && <a href={p.details} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-paper transition hover:border-white hover:bg-white/10">Details <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">→</span></a>}
                    </div>
                    {p.demoNote && <p className="mt-3 text-xs text-slate">{p.demoNote}</p>}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* D — HOW I WORK: scroll-driven timeline */}
        <section id="process" className="mx-auto max-w-shell scroll-mt-24 px-5 py-16 sm:py-20 md:px-8 lg:py-24" aria-labelledby="process-heading">
          <Reveal><Eyebrow>How I Work</Eyebrow>
          <h2 id="process-heading" className="mt-4 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
            <KineticText text="Four steps. No mystery." highlight="steps" />
          </h2>
          <p className="mt-3 max-w-xl text-slate">Scroll — the timeline fills as you go. Select any step to jump to it.</p></Reveal>
          <div ref={processRef} className="mt-12 grid gap-8 lg:grid-cols-12">
            <ol className="relative space-y-2 lg:col-span-5">
              <div className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-white/10" aria-hidden="true" />
              <motion.div className="absolute left-[27px] top-6 w-0.5 origin-top bg-gradient-to-b from-pink to-violet" style={{ scaleY: processFill, height: "calc(100% - 3rem)" }} aria-hidden="true" />
              {STEPS.map((s, i) => (
                <li key={s.n} className="relative">
                  <button onClick={() => setActiveStep(i)} aria-current={activeStep === i}
                    className={`flex w-full items-start gap-4 rounded-2xl p-3 text-left transition ${activeStep === i ? "bg-white/[0.07] shadow-[0_14px_40px_-20px_rgba(0,0,0,0.8)]" : "hover:bg-white/[0.04]"}`}>
                    <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-sm font-black transition-all duration-300 ${activeStep === i ? "bg-gradient-to-br from-pink to-violet text-ink scale-110" : "bg-white/[0.06] text-slate border border-white/15"}`}>{s.n}</span>
                    <span className="pt-2">
                      <span className={`block font-display text-xl font-bold transition ${activeStep === i ? "text-paper" : "text-slate"}`}>{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate">{s.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-7">
              <div className="glass relative h-full min-h-[16rem] overflow-hidden rounded-[1.75rem] p-6 sm:p-8 md:p-10">
                <div className="absolute left-0 top-0 h-1 bg-gradient-to-r from-pink to-violet transition-all duration-500" style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }} aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.div key={activeStep} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <p className="font-display text-5xl font-black text-white/[0.08]" aria-hidden="true">{STEPS[activeStep].n}</p>
                    <h3 className="mt-2 font-display text-3xl font-bold">{STEPS[activeStep].title}</h3>
                    <p className="mt-3 max-w-xl text-lg text-slate">{STEPS[activeStep].text}</p>
                    <p className="mt-6 text-sm font-medium text-slate">Step {activeStep + 1} of {STEPS.length}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* E — TECHNOLOGY */}
        <section id="tech" className="scroll-mt-24 border-t border-white/[0.06] bg-night/60 py-16 sm:py-20 lg:py-24" aria-labelledby="tech-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <Reveal variant="clip"><Eyebrow>The Stack</Eyebrow>
            <h2 id="tech-heading" className="mt-4 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
              <KineticText text="The stack I build with." highlight="stack" />
            </h2></Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH.map((g, gi) => (
                <Reveal key={g.group} delay={gi * 0.07} variant="scale">
                  <div className="glass group rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                    <h3 className="font-display text-lg font-bold text-gold">{g.group}</h3>
                    <ul className="mt-4 flex flex-col gap-2">{g.items.map((t) => <li key={t} className="text-paper/85 transition hover:text-white hover:translate-x-1">{t}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* F — ABOUT */}
        <section id="about" className="mx-auto max-w-shell scroll-mt-24 px-5 py-16 sm:py-20 md:px-8 lg:py-24" aria-labelledby="about-heading">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-[1.75rem] border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/adil-portfolio/about-work.webp" alt="Adil at work: the School English LMS open on a laptop next to its code." loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:aspect-[4/5]" />
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal><Eyebrow>About</Eyebrow>
              <h2 id="about-heading" className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Adil</h2></Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-2xl text-xl leading-relaxed text-paper">
                  I&apos;m a developer focused on building{" "}
                  <span className="relative inline-block">practical
                    <span className="absolute -bottom-1 left-0 h-[0.14em] w-full rounded-full bg-gold" aria-hidden="true" />
                  </span>{" "}
                  digital products and AI-powered business solutions — automations and integrations that save time, answer customers and make everyday work simpler.
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">I work directly with clients and build individual solutions — no template approaches. From design and frontend through backend to deployment, and after launch: technical support, bug fixes and further development. The cost is lower than at large outsourcing companies.</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">Less, but better: one clear solution, built well, instead of many half-finished features.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* G — CONTACT */}
        <section id="contact" className="mx-auto max-w-shell scroll-mt-24 px-5 pb-16 sm:pb-20 md:px-8 lg:pb-24" aria-labelledby="contact-heading">
          <Reveal variant="clip">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1B2340] via-[#241B3A] to-ink px-5 py-12 text-center sm:px-7 sm:py-16 md:px-12">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet/25 blur-[90px]" aria-hidden="true" />
              <h2 id="contact-heading" className="relative mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                <KineticText text="Have a process worth automating?" highlight="automating" gradientHighlight />
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-lg text-slate">Let&apos;s turn it into a smarter digital solution.</p>
              <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Magnetic className="w-full sm:w-auto"><a href={`mailto:${EMAIL}`} className="flex min-h-[52px] w-full items-center justify-center break-all rounded-full bg-gold px-6 py-3 text-center text-sm font-bold text-ink transition hover:brightness-110 sm:w-auto sm:text-base">Email — {EMAIL}</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href={GITHUB} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/25 px-6 py-3 text-center font-semibold text-paper transition hover:bg-white hover:text-ink sm:w-auto">GitHub ↗</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/25 px-6 py-3 text-center font-semibold text-paper transition hover:bg-white hover:text-ink sm:w-auto">LinkedIn ↗</a></Magnetic>
                <Magnetic className="w-full sm:w-auto"><a href={THREADS} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/25 px-6 py-3 text-center font-semibold text-paper transition hover:bg-white hover:text-ink sm:w-auto">Threads ↗</a></Magnetic>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/[0.07] py-8">
        <Reveal>
          <div className="mx-auto flex max-w-shell flex-wrap items-center justify-between gap-3 px-5 text-sm text-slate md:px-8">
            <span>© 2026 ADIL — AI Automation &amp; Full-Stack Development</span>
            <a href="#top" className="group inline-flex min-h-[44px] items-center font-semibold text-paper transition hover:text-lav">Back to top <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">↑</span></a>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
