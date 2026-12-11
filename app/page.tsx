"use client";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import AutomationDiagram from "../components/AutomationDiagram";
import ScrollProgress from "../components/ScrollProgress";
import CursorGlow from "../components/CursorGlow";
import Magnetic from "../components/Magnetic";
import KineticText from "../components/KineticText";
import Marquee from "../components/Marquee";

const EMAIL = "adik.muhametov@gmail.com";
const GITHUB = "https://github.com/Adil240199";
const LINKEDIN = "https://www.linkedin.com/in/adilzhan-mukhametov-893a842b1/";
const THREADS = "https://www.threads.net/@adik_mukhametov";

const SERVICES = [
  { n: "01", icon: "bolt", title: "AI Business Automation", text: "Automating repetitive business processes and customer communication — so the work happens even when you are busy.", points: ["Customer questions, answered", "Bookings without manual work", "Routine tasks, handled"], tone: "bg-ink text-paper" },
  { n: "02", icon: "link", title: "AI Integrations", text: "Connecting AI models, APIs, CRM systems, messaging platforms and the tools a business already uses.", points: ["AI models & APIs", "CRM & messaging platforms", "Existing tools, connected"], tone: "bg-deepblue text-white" },
  { n: "03", icon: "code", title: "Custom Web Development", text: "Building modern web applications, dashboards and digital platforms — practical products, not templates.", points: ["Web apps & dashboards", "Multilingual & SEO-ready", "Clean, maintainable code", "Built to grow with the business"], tone: "bg-white text-ink border border-ink/10" },
] as const;

const PROJECTS = [
  {
    id: "01", name: "AI Business Assistant", tag: "AI customer communication",
    desc: "An AI administrator for small and micro businesses — shown here with a barbershop example. It answers questions about services and prices, opening hours and location, books appointments, and takes everyday admin work off the team: bookings, requests and routine tasks. An example of AI-powered customer communication and business automation.",
    tech: ["AI assistant", "Booking flow", "Messaging channels"],
    demo: "https://ai-admin-validation.onrender.com/demo", demoLabel: "Live Demo",
    demoNote: "Demo runs on a free tier and may take a moment to wake up.",
    github: null as string | null,
    image: "/adil-portfolio/automation-network.webp",
    imageAlt: "Abstract illustration of connected systems: a customer message becomes a booking through AI.",
  },
  {
    id: "02", name: "School English LMS", tag: "Learning platform",
    desc: "A learning management system for an online English school — lessons, scheduling and a personalised learning experience. It grew from a learning project into a working product.",
    tech: ["React.js", "Node.js", "MongoDB"],
    demo: "https://school-raymea.vercel.app/", demoLabel: "Live Site",
    demoNote: null as string | null,
    github: null as string | null, // GitHub repo not verified as public — add link only when confirmed.
    image: null as string | null,
    imageAlt: "",
  },
  {
    id: "03", name: "CRM Platform", tag: "Custom business system",
    desc: "A custom CRM solution built with Django and Next.js. [Editable placeholder — add a short description, scope and links when ready. No features or results are claimed here.]",
    tech: ["Django", "Next.js"],
    demo: null as string | null, demoLabel: "Live Demo",
    demoNote: null as string | null,
    github: null as string | null,
    image: null as string | null,
    imageAlt: "",
  },
  {
    id: "04", name: "Kancelaria Hasso", tag: "Law firm website",
    desc: "Website for a law firm. My role: UI/UX, page structure and the visual part of the interface.",
    tech: ["UI/UX", "Page structure", "Visual design"],
    demo: "https://kancelariahasso.pl/", demoLabel: "Live Site",
    demoNote: null as string | null,
    github: null as string | null,
    image: null as string | null,
    imageAlt: "",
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
  { id: "services", label: "What I Do" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "How I Work" },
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

function Wordmark() {
  const reduce = useReducedMotion();
  return (
    <div className="flex overflow-hidden font-display text-[22vw] font-black leading-[0.85] tracking-tight text-ink sm:text-[9rem] md:text-[11rem]" aria-label="ADIL">
      {"ADIL".split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={reduce ? false : { y: "110%", rotate: 6 }}
          animate={{ y: 0, rotate: 0 }}
          whileHover={reduce ? undefined : { y: -12, transition: { type: "spring", stiffness: 300, damping: 12 } }}
          transition={{ duration: 0.8, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          className={i === 3 ? "text-deepblue" : undefined}
        >
          {ch}
        </motion.span>
      ))}
      <motion.span
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 16 }}
        className="mt-[0.55em] ml-2 inline-block h-4 w-4 rounded-full bg-gold sm:h-6 sm:w-6"
        aria-hidden="true"
      />
    </div>
  );
}

export default function Home() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const [activeStep, setActiveStep] = useState(0);
  const [activeSection, setActiveSection] = useState("");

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
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <ScrollProgress />
      <CursorGlow />
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to projects</a>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-shell items-center justify-between px-5 py-4 md:px-8" aria-label="Main navigation">
          <a href="#top" className="font-display text-xl font-black tracking-tight">ADIL<span className="text-gold">.</span></a>
          <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
            {NAV.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={`relative py-1 transition ${activeSection === id ? "text-deepblue" : "hover:text-deepblue"}`}>
                  {label}
                  {activeSection === id && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-gold" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <Magnetic><a href="#contact" className="inline-block rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-deepblue">Let&apos;s Work Together</a></Magnetic>
        </nav>
      </header>

      {/* A — HERO */}
      <main id="top">
        <section ref={heroRef} className="relative mx-auto max-w-shell px-5 pb-16 pt-10 md:px-8 md:pt-16" aria-labelledby="hero-heading">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />
          <motion.div style={{ y: heroY, scale: reduce ? 1 : heroScale, opacity: reduce ? 1 : heroOpacity }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot" aria-hidden="true" />
              Available for new projects
              <span className="text-slate">· AI Automation &amp; Full-Stack Development</span>
            </div>
            <Wordmark />
            <h1 id="hero-heading" className="mt-8 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              <KineticText text="Turning ideas into intelligent digital solutions." highlight="intelligent" delay={0.5} />
            </h1>
            <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="max-w-xl text-lg leading-relaxed text-slate">
                  I build AI-powered automations, smart integrations and digital products that help businesses work smarter.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Magnetic><a href="#projects" className="inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-deepblue">Explore Projects</a></Magnetic>
                  <Magnetic><a href="#contact" className="inline-block rounded-full border-2 border-ink px-6 py-3 font-semibold transition hover:bg-ink hover:text-white">Let&apos;s Work Together</a></Magnetic>
                </div>
              </div>
              <div className="md:col-span-5"><AutomationDiagram /></div>
            </div>
          </motion.div>
        </section>

        {/* Kinetic marquee strip */}
        <Marquee />

        {/* B — WHAT I DO */}
        <section id="services" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 md:px-8" aria-labelledby="services-heading">
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">What I Do</p>
          <h2 id="services-heading" className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            <KineticText text="Practical automation, not technology for its own sake." highlight="automation" />
          </h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} variant="scale" className="h-full">
                <article className={`group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_60px_-24px_rgba(22,35,58,.45)] ${s.tone} ${s.tone.includes("bg-white") ? "shadow-[0_18px_50px_-28px_rgba(22,35,58,.4)]" : ""}`}>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-gold transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <ServiceIcon kind={s.icon} />
                    </span>
                    <span className="font-display text-sm font-bold opacity-70">{s.n}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-85">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-sm font-medium">
                    {s.points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-gold">—</span>{p}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Website audit — compact offer */}
          <Reveal delay={0.1} className="mt-6">
            <div className="flex flex-col gap-4 rounded-3xl bg-ink p-7 text-paper sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Website Audit</p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug">Is your website losing enquiries?</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">I check speed, the mobile version and the path to an enquiry — find what stops people contacting you, and fix it.</p>
              </div>
              <Magnetic><a href="#contact" className="inline-block shrink-0 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:brightness-95">Request an Audit</a></Magnetic>
            </div>
          </Reveal>
        </section>

        {/* C — PROJECTS */}
        <section id="projects" className="scroll-mt-24 bg-mist py-20" aria-labelledby="projects-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <Reveal variant="clip"><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">Selected Projects</p>
            <h2 id="projects-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
              <KineticText text="Work that solves real problems." highlight="real" />
            </h2>
            <p className="mt-3 max-w-xl text-slate">No invented results or testimonials — each project is shown as it is, with a live link where one exists.</p></Reveal>
            <div className="mt-10 space-y-6">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.05}>
                  <article className="group grid gap-6 rounded-3xl border border-ink/10 bg-white p-7 shadow-[0_18px_50px_-28px_rgba(22,35,58,.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-28px_rgba(22,35,58,.45)] md:grid-cols-12 md:p-9">
                    <div className="md:col-span-7">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-sm font-bold text-gold">{p.id}</span>
                        <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-slate">{p.tag}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold transition-colors group-hover:text-deepblue sm:text-3xl">{p.name}</h3>
                      <p className="mt-3 max-w-xl leading-relaxed text-slate">{p.desc}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                        {p.tech.map((t) => <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-semibold transition hover:border-ink hover:bg-ink hover:text-white">{t}</li>)}
                      </ul>
                    </div>
                    <div className="flex flex-col justify-between gap-5 md:col-span-5 md:border-l md:border-ink/10 md:pl-6">
                      {p.image ? (
                        <div className="overflow-hidden rounded-2xl">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-ink p-5 text-paper">
                          <p className="font-display text-lg font-bold">{p.name}</p>
                          <p className="mt-1 text-sm text-paper/70">Preview — {p.tag}. Open the live link to try it.</p>
                          <div className="mt-4 flex gap-2" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-gold animate-pulse-dot" /><span className="h-2 w-2 rounded-full bg-deepblue" /><span className="h-2 w-2 rounded-full bg-white/60" /></div>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-3">
                        {p.demo ? <a href={p.demo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-deepblue">{p.demoLabel} <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">↗</span></a> : <span className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-slate">Live link — to be added</span>}
                        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition hover:bg-ink hover:text-white">GitHub <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">↗</span></a>}
                      </div>
                      {p.demoNote && <p className="text-xs text-slate">{p.demoNote}</p>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* D — HOW I WORK: scroll-driven timeline */}
        <section id="process" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 md:px-8" aria-labelledby="process-heading">
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">How I Work</p>
          <h2 id="process-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
            <KineticText text="Four steps. No mystery." highlight="steps" />
          </h2>
          <p className="mt-3 max-w-xl text-slate">Scroll — the timeline fills as you go. Select any step to jump to it.</p></Reveal>
          <div ref={processRef} className="mt-10 grid gap-8 md:grid-cols-12">
            <ol className="relative space-y-2 md:col-span-5">
              <div className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-ink/10" aria-hidden="true" />
              <motion.div className="absolute left-[27px] top-6 w-0.5 origin-top bg-gold" style={{ scaleY: processFill, height: "calc(100% - 3rem)" }} aria-hidden="true" />
              {STEPS.map((s, i) => (
                <li key={s.n} className="relative">
                  <button onClick={() => setActiveStep(i)} aria-current={activeStep === i}
                    className={`flex w-full items-start gap-4 rounded-2xl p-3 text-left transition ${activeStep === i ? "bg-white shadow-[0_14px_40px_-20px_rgba(22,35,58,.35)]" : "hover:bg-white/60"}`}>
                    <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-sm font-black transition-all duration-300 ${activeStep === i ? "bg-gold text-ink scale-110" : "bg-white text-slate border border-ink/15"}`}>{s.n}</span>
                    <span className="pt-2">
                      <span className={`block font-display text-xl font-bold transition ${activeStep === i ? "text-ink" : "text-slate"}`}>{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate">{s.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="md:col-span-7">
              <div className="relative h-full min-h-[16rem] overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 md:p-10">
                <div className="absolute left-0 top-0 h-1 bg-gold transition-all duration-500" style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }} aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.div key={activeStep} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <p className="font-display text-5xl font-black text-mist" aria-hidden="true">{STEPS[activeStep].n}</p>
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
        <section id="tech" className="bg-ink py-20 text-paper" aria-labelledby="tech-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <Reveal variant="clip"><p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Technology</p>
            <h2 id="tech-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
              <KineticText text="The stack I build with." highlight="stack" />
            </h2></Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH.map((g, gi) => (
                <Reveal key={g.group} delay={gi * 0.07} variant="scale">
                  <div className="group rounded-3xl border border-white/15 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60">
                    <h3 className="font-display text-lg font-bold text-gold">{g.group}</h3>
                    <ul className="mt-4 space-y-2">{g.items.map((t) => <li key={t} className="text-paper/90 transition hover:text-white hover:translate-x-1 inline-block">{t}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* F — ABOUT */}
        <section id="about" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 md:px-8" aria-labelledby="about-heading">
          <div className="grid gap-8 md:grid-cols-12">
            <Reveal className="md:col-span-4"><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">About</p>
            <h2 id="about-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Adil</h2></Reveal>
            <Reveal className="md:col-span-8" delay={0.1}>
              <p className="max-w-2xl text-xl leading-relaxed">
                <KineticText text="I'm a developer focused on building practical digital products and AI-powered business solutions — automations and integrations that save time, answer customers and make everyday work simpler." highlight="practical" delay={0.1} />
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate">I work directly with clients and build individual solutions — no template approaches. From design and frontend through backend to deployment, and after launch: technical support, bug fixes and further development. The cost is lower than at large outsourcing companies.</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate">Less, but better: one clear solution, built well, instead of many half-finished features.</p>
            </Reveal>
          </div>
        </section>

        {/* G — CONTACT */}
        <section id="contact" className="mx-auto max-w-shell scroll-mt-24 px-5 pb-24 md:px-8" aria-labelledby="contact-heading">
          <Reveal variant="clip">
            <div className="rounded-[2rem] bg-ink px-7 py-14 text-center text-paper md:px-12">
              <h2 id="contact-heading" className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                <KineticText text="Have a process worth automating?" highlight="automating" />
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-paper/75">Let&apos;s turn it into a smarter digital solution.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Magnetic><a href={`mailto:${EMAIL}`} className="inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:brightness-95">Email — {EMAIL}</a></Magnetic>
                <Magnetic><a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-ink">GitHub ↗</a></Magnetic>
                <Magnetic><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-ink">LinkedIn ↗</a></Magnetic>
                <Magnetic><a href={THREADS} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-ink">Threads ↗</a></Magnetic>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-ink/10 py-8">
        <Reveal>
          <div className="mx-auto flex max-w-shell flex-wrap items-center justify-between gap-3 px-5 text-sm text-slate md:px-8">
            <span>© 2026 ADIL — AI Automation &amp; Full-Stack Development</span>
            <a href="#top" className="group font-semibold text-ink transition hover:text-deepblue">Back to top <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">↑</span></a>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
