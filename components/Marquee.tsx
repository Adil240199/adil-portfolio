"use client";

/** Infinite kinetic marquee strip (reference wording). Content is duplicated for a seamless loop; the duplicate is aria-hidden. */
const ITEMS = ["Business Automation", "AI Integrations", "Custom Web Apps", "CRM & LMS", "Process Optimization", "Digital Solutions"];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center whitespace-nowrap">
          <span className="px-7 font-display text-base font-extrabold uppercase tracking-[0.24em] text-paper/85 sm:text-lg">{t}</span>
          <span className="text-gold" aria-hidden="true">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="group overflow-hidden border-y border-white/10 bg-white/[0.03] py-5 text-paper">
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
