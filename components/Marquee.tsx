"use client";

/** Infinite kinetic marquee strip. Content is duplicated for a seamless loop; the duplicate is aria-hidden. */
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="flex items-center whitespace-nowrap">
          <span className="px-7 font-display text-base font-extrabold uppercase tracking-[0.24em] text-ink/80 sm:text-lg">{t}</span>
          <span className="text-[#2B7FFF]" aria-hidden="true">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="group overflow-hidden border-y border-white/80 bg-white/45 py-5 text-ink backdrop-blur">
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
