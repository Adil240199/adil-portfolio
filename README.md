# ADIL — AI Automation & Full-Stack Development

Premium personal portfolio. Next.js 14 + TypeScript + Tailwind CSS, static export for GitHub Pages.

**Live site (once Pages is enabled):** https://adil240199.github.io/adil-portfolio/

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
- LinkedIn URL: `LINKEDIN` in `app/page.tsx` (currently a placeholder link to `#contact`).
- CRM Platform description: placeholder text in `app/page.tsx` — add real scope/links when ready.
- School English LMS stack uses the brief (React.js, Node.js, MongoDB); GitHub link omitted — no public repo verified.
- AI Business Assistant demo runs on a free tier and may take a moment to wake up.
