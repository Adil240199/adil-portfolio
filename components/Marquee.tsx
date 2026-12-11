"use client";

/** Infinite kinetic marquee strip. Content is duplicated for a seamless loop; the duplicate is aria-hidden. */
const ITEMS = ["AI Automation", "AI Assistants", "API Integrations", "Web Applications", "Business Process Automation"];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center whitespace-nowrap">
          <span className="px-5 font-display text-sm font-bold uppercase tracking-[0.22em]">{t}</span>
          <span className="text-gold" aria-hidden="true">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="group overflow-hidden border-y border-ink/10 bg-ink py-3 text-paper">
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
