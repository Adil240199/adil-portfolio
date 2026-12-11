"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Small animated connected-systems graphic: request -> AI -> action. Pure SVG, no images. */
export default function AutomationDiagram() {
  const reduce = useReducedMotion();
  const nodes = [
    { x: 30, y: 70, label: "Message" },
    { x: 150, y: 70, label: "AI" },
    { x: 270, y: 70, label: "Booking" },
  ];
  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-[0_18px_50px_-24px_rgba(22,35,58,.35)]" role="img" aria-label="Diagram: a customer message goes to the AI assistant, which creates a booking.">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">How automation works</p>
      <svg viewBox="0 0 300 140" className="mt-3 w-full" aria-hidden="true">
        <line x1="52" y1="70" x2="128" y2="70" stroke="#0B5777" strokeWidth="2" className={reduce ? undefined : "animate-dash"} />
        <line x1="172" y1="70" x2="248" y2="70" stroke="#0B5777" strokeWidth="2" className={reduce ? undefined : "animate-dash"} />
        {nodes.map((n, i) => (
          <g key={n.label}>
            <motion.circle
              cx={n.x} cy={n.y} r={i === 1 ? 26 : 22}
              fill={i === 1 ? "#16233A" : "#F7F5F0"} stroke="#EDB35B" strokeWidth="2"
              initial={false}
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
            />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={i === 1 ? "#F7F5F0" : "#16233A"}>{i === 1 ? "AI" : "●"}</text>
            <text x={n.x} y={118} textAnchor="middle" fontSize="11" fontWeight="600" fill="#6B7787">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
        <span className="rounded-full bg-mist px-3 py-1">Answers in seconds</span>
        <span className="rounded-full bg-mist px-3 py-1">No missed calls</span>
        <span className="rounded-full bg-[#EDB35B]/25 px-3 py-1">Booked — no manual work</span>
      </div>
      <p className="mt-3 text-sm text-slate">Example flow from the AI Business Assistant project below.</p>
    </div>
  );
}
