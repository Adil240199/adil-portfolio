# ADIL — AI Automation & Full-Stack Development

Premium personal portfolio. Next.js 14 + TypeScript + Tailwind CSS, static export for GitHub Pages.

**Live site:** https://adil240199.github.io/adil-portfolio/ (GitHub Pages, source: GitHub Actions)

## Motion
Framer Motion only, no heavy 3D libraries. Scroll progress bar, kinetic word-stagger headlines (`components/KineticText.tsx`), animated marquee (`components/Marquee.tsx`), magnetic buttons (`components/Magnetic.tsx`, desktop only), cursor spotlight (`components/CursorGlow.tsx`, desktop only), scroll-driven How I Work timeline, section clip/fade reveals (`components/Reveal.tsx`). All motion respects `prefers-reduced-motion` and has lightweight mobile fallbacks.

## Visuals
`public/automation-network.webp` — abstract connected-systems illustration in the brand palette, generated with Canva (Canva asset MAHdbGT2fM0, https://www.canva.com/M/MAHdbGT2fM0), used as the AI Business Assistant project preview. No stock photos, no invented screenshots or stats.

## Palette (approved, swappable in `tailwind.config.ts`)
Navy `#1F2A3A` / ink `#16233A`, paper `#F7F5F0`, mist `#EEF1F4`, slate `#6B7787`, gold `#EDB35B`, deep blue `#0B5777`.

## Develop
```bash
npm install
npm run dev
npm run build   # outputs static site to ./out
```

## Deploy
Push to `main` — `.github/workflows/deploy.yml` builds and deploys to GitHub Pages (source: GitHub Actions).
In repo Settings → Pages, set Source to **GitHub Actions** if not already set.

## Editable placeholders
- LinkedIn URL: `LINKEDIN` in `app/page.tsx` — https://www.linkedin.com/in/adilzhan-mukhametov-893a842b1/ (added 2026-12-11).
- CRM Platform description: placeholder text in `app/page.tsx` — add real scope/links when ready.
- School English LMS stack uses the brief (React.js, Node.js, MongoDB); GitHub link omitted — no public repo verified.
- AI Business Assistant demo runs on a free tier and may take a moment to wake up.
