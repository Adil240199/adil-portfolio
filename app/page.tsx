"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Reveal from "../components/Reveal";
import AutomationDiagram from "../components/AutomationDiagram";

const EMAIL = "adik.muhametov@gmail.com";
const GITHUB = "https://github.com/Adil240199";
/* EDITABLE: LinkedIn URL unknown — replace the placeholder below when available. */
const LINKEDIN = "#contact"; // TODO: replace with real LinkedIn profile URL

const SERVICES = [
  { n: "01", title: "AI Business Automation", text: "Automating repetitive business processes and customer communication — so the work happens even when you are busy.", points: ["Customer questions, answered", "Bookings without manual work", "Routine tasks, handled"], tone: "bg-ink text-paper" },
  { n: "02", title: "AI Integrations", text: "Connecting AI models, APIs, CRM systems, messaging platforms and the tools a business already uses.", points: ["AI models & APIs", "CRM & messaging platforms", "Existing tools, connected"], tone: "bg-deepblue text-white" },
  { n: "03", title: "Custom Web Development", text: "Building modern web applications, dashboards and digital platforms — practical products, not templates.", points: ["Web apps & dashboards", "Clean, maintainable code", "Built to grow with the business"], tone: "bg-white text-ink border border-ink/10" },
];

const PROJECTS = [
  {
    id: "01", name: "AI Business Assistant", tag: "AI customer communication",
    desc: "A demo AI assistant for barbershops. It answers questions about services and prices, opening hours and location — and books appointments. An example of AI-powered customer communication and business automation.",
    tech: ["AI assistant", "Booking flow", "Messaging channels"],
    demo: "https://ai-admin-validation.onrender.com/demo", demoLabel: "Live Demo",
    demoNote: "Demo runs on a free tier and may take a moment to wake up.",
    github: null as string | null,
  },
  {
    id: "02", name: "School English LMS", tag: "Learning platform",
    desc: "A learning management system for an online English school — lessons, scheduling and a personalised learning experience. Stack and details are editable in the source.",
    tech: ["React.js", "Node.js", "MongoDB"],
    demo: "https://school-raymea.vercel.app/", demoLabel: "Live Site",
    demoNote: null as string | null,
    github: null as string | null, // GitHub repo not verified as public — add link only when confirmed.
  },
  {
    id: "03", name: "CRM Platform", tag: "Custom business system",
    desc: "A custom CRM solution built with Django and Next.js. [Editable placeholder — add a short description, scope and links when ready. No features or results are claimed here.]",
    tech: ["Django", "Next.js"],
    demo: null as string | null, demoLabel: "Live Demo",
    demoNote: null as string | null,
    github: null as string | null,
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

function Wordmark() {
  const reduce = useReducedMotion();
  return (
    <div className="flex overflow-hidden font-display text-[22vw] font-black leading-[0.85] tracking-tight text-ink sm:text-[9rem] md:text-[11rem]" aria-label="ADIL">
      {"ADIL".split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={reduce ? false : { y: "110%", rotate: 6 }}
          animate={{ y: 0, rotate: 0 }}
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
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to projects</a>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-shell items-center justify-between px-5 py-4 md:px-8" aria-label="Main navigation">
          <a href="#top" className="font-display text-xl font-black tracking-tight">ADIL<span className="text-gold">.</span></a>
          <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
            <li><a className="hover:text-deepblue" href="#services">What I Do</a></li>
            <li><a className="hover:text-deepblue" href="#projects">Projects</a></li>
            <li><a className="hover:text-deepblue" href="#process">How I Work</a></li>
            <li><a className="hover:text-deepblue" href="#about">About</a></li>
          </ul>
          <a href="#contact" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-deepblue">Let&apos;s Work Together</a>
        </nav>
      </header>

      {/* A — HERO */}
      <main id="top">
        <section ref={heroRef} className="mx-auto max-w-shell px-5 pb-16 pt-10 md:px-8 md:pt-16" aria-labelledby="hero-heading">
          <motion.div style={{ y: heroY }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot" aria-hidden="true" />
              Available for new projects
              <span className="text-slate">· AI Automation &amp; Full-Stack Development</span>
            </div>
            <Wordmark />
            <h1 id="hero-heading" className="mt-8 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Turning ideas into <span className="text-outline">intelligent</span> digital solutions.
            </h1>
            <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="max-w-xl text-lg leading-relaxed text-slate">
                  I build AI-powered automations, smart integrations and digital products that help businesses work smarter.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#projects" className="rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-deepblue">Explore Projects</a>
                  <a href="#contact" className="rounded-full border-2 border-ink px-6 py-3 font-semibold transition hover:bg-ink hover:text-white">Let&apos;s Work Together</a>
                </div>
              </div>
              <div className="md:col-span-5"><AutomationDiagram /></div>
            </div>
          </motion.div>
        </section>

        {/* Marquee strip — kinetic typography, CSS only */}
        <div className="overflow-hidden border-y border-ink/10 bg-ink py-3 text-paper" aria-hidden="true">
          <p className="whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.22em]">
            AI Automation&nbsp;&nbsp;·&nbsp;&nbsp;AI Assistants&nbsp;&nbsp;·&nbsp;&nbsp;API Integrations&nbsp;&nbsp;·&nbsp;&nbsp;Web Applications&nbsp;&nbsp;·&nbsp;&nbsp;Business Process Automation&nbsp;&nbsp;·&nbsp;&nbsp;
          </p>
        </div>

        {/* B — WHAT I DO */}
        <section id="services" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 md:px-8" aria-labelledby="services-heading">
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">What I Do</p>
          <h2 id="services-heading" className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">Practical automation, not technology for its own sake.</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} className="h-full">
                <article className={`flex h-full flex-col rounded-3xl p-7 ${s.tone} ${s.tone.includes("bg-white") ? "shadow-[0_18px_50px_-28px_rgba(22,35,58,.4)]" : ""}`}>
                  <span className="font-display text-sm font-bold opacity-70">{s.n}</span>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-85">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-sm font-medium">
                    {s.points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-gold">—</span>{p}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* C — PROJECTS */}
        <section id="projects" className="scroll-mt-24 bg-mist py-20" aria-labelledby="projects-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">Selected Projects</p>
            <h2 id="projects-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">Work that solves real problems.</h2>
            <p className="mt-3 max-w-xl text-slate">No invented results or testimonials — each project is shown as it is, with a live link where one exists.</p></Reveal>
            <div className="mt-10 space-y-6">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.05}>
                  <article className={`grid gap-6 rounded-3xl border border-ink/10 bg-white p-7 shadow-[0_18px_50px_-28px_rgba(22,35,58,.35)] md:grid-cols-12 md:p-9 ${i % 2 === 1 ? "" : ""}`}>
                    <div className="md:col-span-7">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-sm font-bold text-gold">{p.id}</span>
                        <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-slate">{p.tag}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{p.name}</h3>
                      <p className="mt-3 max-w-xl leading-relaxed text-slate">{p.desc}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                        {p.tech.map((t) => <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-semibold">{t}</li>)}
                      </ul>
                    </div>
                    <div className="flex flex-col justify-between gap-5 md:col-span-5 md:border-l md:border-ink/10 md:pl-6">
                      <div className="rounded-2xl bg-ink p-5 text-paper">
                        <p className="font-display text-lg font-bold">{p.name}</p>
                        <p className="mt-1 text-sm text-paper/70">Preview — {p.tag}. Open the live link to try it.</p>
                        <div className="mt-4 flex gap-2" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-gold" /><span className="h-2 w-2 rounded-full bg-deepblue" /><span className="h-2 w-2 rounded-full bg-white/60" /></div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {p.demo ? <a href={p.demo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-deepblue">{p.demoLabel} ↗</a> : <span className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-slate">Live link — to be added</span>}
                        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold hover:bg-ink hover:text-white">GitHub ↗</a>}
                      </div>
                      {p.demoNote && <p className="text-xs text-slate">{p.demoNote}</p>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* D — HOW I WORK */}
        <section id="process" className="mx-auto max-w-shell scroll-mt-24 px-5 py-20 md:px-8" aria-labelledby="process-heading">
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-deepblue">How I Work</p>
          <h2 id="process-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">Four steps. No mystery.</h2></Reveal>
          <div className="mt-10" role="tablist" aria-label="Work process">
            <div className="flex flex-wrap gap-2">
              {STEPS.map((s, i) => (
                <button key={s.n} role="tab" aria-selected={activeStep === i} onClick={() => setActiveStep(i)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeStep === i ? "bg-ink text-white" : "border border-ink/20 bg-white hover:border-ink"}`}>
                  {s.n} — {s.title}
                </button>
              ))}
            </div>
            <div className="relative mt-6 overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 md:p-10">
              <div className="absolute left-0 top-0 h-1 bg-gold transition-all duration-500" style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }} aria-hidden="true" />
              <p className="font-display text-5xl font-black text-mist" aria-hidden="true">{STEPS[activeStep].n}</p>
              <h3 className="mt-2 font-display text-3xl font-bold">{STEPS[activeStep].title}</h3>
              <p className="mt-3 max-w-xl text-lg text-slate">{STEPS[activeStep].text}</p>
              <p className="mt-6 text-sm font-medium text-slate">Step {activeStep + 1} of {STEPS.length} — select a step above to explore the process.</p>
            </div>
          </div>
        </section>

        {/* E — TECHNOLOGY */}
        <section id="tech" className="bg-ink py-20 text-paper" aria-labelledby="tech-heading">
          <div className="mx-auto max-w-shell px-5 md:px-8">
            <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Technology</p>
            <h2 id="tech-heading" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">The stack I build with.</h2></Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH.map((g) => (
                <Reveal key={g.group}>
                  <div className="rounded-3xl border border-white/15 p-6">
                    <h3 className="font-display text-lg font-bold text-gold">{g.group}</h3>
                    <ul className="mt-4 space-y-2">{g.items.map((t) => <li key={t} className="text-paper/90">{t}</li>)}</ul>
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
              <p className="max-w-2xl text-xl leading-relaxed">I&apos;m a developer focused on building practical digital products and AI-powered business solutions — automations and integrations that save time, answer customers and make everyday work simpler.</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate">Less, but better: one clear solution, built well, instead of many half-finished features.</p>
            </Reveal>
          </div>
        </section>

        {/* G — CONTACT */}
        <section id="contact" className="mx-auto max-w-shell scroll-mt-24 px-5 pb-24 md:px-8" aria-labelledby="contact-heading">
          <Reveal>
            <div className="rounded-[2rem] bg-ink px-7 py-14 text-center text-paper md:px-12">
              <h2 id="contact-heading" className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">Have a process worth automating?</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-paper/75">Let&apos;s turn it into a smarter digital solution.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={`mailto:${EMAIL}`} className="rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:brightness-95">Email — {EMAIL}</a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white hover:bg-white hover:text-ink">GitHub ↗</a>
                <a href={LINKEDIN} className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white hover:bg-white hover:text-ink">LinkedIn ↗</a>
              </div>
              <p className="mt-5 text-xs text-paper/50">LinkedIn link is a placeholder — add the real profile URL in app/page.tsx (LINKEDIN).</p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-ink/10 py-8">
        <div className="mx-auto flex max-w-shell flex-wrap items-center justify-between gap-3 px-5 text-sm text-slate md:px-8">
          <span>© 2026 ADIL — AI Automation &amp; Full-Stack Development</span>
          <a href="#top" className="font-semibold text-ink hover:text-deepblue">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
