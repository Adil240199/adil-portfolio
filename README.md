# ADIL — AI Automation & Full-Stack Development

Premium personal portfolio. Next.js 14 + TypeScript + Tailwind CSS, static export for GitHub Pages.

**Live site:** https://adil240199.github.io/adil-portfolio/ (GitHub Pages, source: GitHub Actions)

## Motion
Framer Motion only, no heavy 3D libraries. Scroll progress bar, kinetic word-stagger headlines (`components/KineticText.tsx`, incl. the italic pink-lavender gradient word), animated marquee (`components/Marquee.tsx`), magnetic buttons (`components/Magnetic.tsx`, desktop only), cursor spotlight (`components/CursorGlow.tsx`, desktop only), scroll-driven How I Work timeline, section clip/fade reveals (`components/Reveal.tsx`), CSS/SVG laptop hero visual with floating glass chips (`components/HeroVisual.tsx`). All motion respects `prefers-reduced-motion` and has lightweight mobile fallbacks.

## Visuals
Real project visuals from the user's own Threads posts (@adik_mukhametov), downloaded and converted to WebP — no stock photos, no invented screenshots:
- `public/ai-admin-demo.webp` — real screenshot of the AI Business Assistant demo (Threads post DguVg9QCB2j).
- `public/lms-dashboard.webp` — real frame from the LMS walkthrough video (Threads post DfCRXm0Dv89).
- `public/kancelaria-hasso.webp` — the Kancelaria Hasso case-study poster (Threads post DguUY9aiDEU).
- `public/about-work.webp` — crop of the intro post photo showing the LMS open on a laptop next to its code (Threads post De9VBp2joTf).
The earlier Canva illustration (`automation-network.webp`) was removed when the real demo screenshot replaced it. CRM Platform keeps a clearly-defined placeholder visual — no real screenshot exists in Threads. The audit photo (Threads post DfenJlpDjeM) was not used: it is a portrait photo with a Russian text overlay.

## Palette (dark cinematic redesign, 2026-12-11 — swappable in `tailwind.config.ts`)
Deep navy-black `#0A0D1A`, night `#0E1226`, surface `#141A2E`, paper `#F4F6FB`, slate `#98A2B8`, gold `#EDB35B` (sparingly), pink-lavender gradient `#F0A6D8 → #A78BFA` for the italic headline word and accents.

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
