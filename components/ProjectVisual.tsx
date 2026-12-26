"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export type ProjectImage = { src: string; alt: string };

/**
 * Card visual: a single screenshot, or a gentle crossfade cycle through
 * several screenshots of the same product. Pauses on hover/focus and
 * stays static when the visitor prefers reduced motion.
 */
export default function ProjectVisual({ images, imagePos, className = "mt-5", fill = false }: { images: ProjectImage[]; imagePos: string; className?: string; fill?: boolean }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const cycling = images.length > 1 && !reduce && !paused;

  useEffect(() => {
    if (!cycling) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [cycling, images.length]);

  return (
    <div
      className={`relative overflow-hidden border-white ${fill ? "h-full min-h-[280px] lg:min-h-full" : "rounded-2xl border"} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={fill ? "absolute inset-0" : "relative aspect-[16/10] w-full"}>
        {images.map((img, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img.src}
            src={img.src}
            alt={i === index ? img.alt : ""}
            aria-hidden={i !== index}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover ${imagePos} transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-white/70 shadow-[0_8px_20px_-10px_rgba(31,111,235,0.7)] px-2.5 py-1.5 backdrop-blur-sm" aria-hidden="true">
          {images.map((img, i) => (
            <span key={img.src} className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-4 bg-[#2B7FFF]" : "w-1.5 bg-ink/25"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
