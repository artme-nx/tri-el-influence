# TRI EL INFLUENCE

Next.js 16 (App Router, statični izvoz) + TypeScript + Tailwind 4 + GSAP ScrollTrigger + Lenis.

```bash
npm install
npm run dev        # http://localhost:3000 (ovdje pokrenut na 3010)
npm run build      # statični izvoz u out/ (basePath /tri-el-influence)
npm run tokens     # design/tokens.json → app/tokens.css
npm run images     # materijali/ → public/img (AVIF + WebP) + public/og.jpg
node scripts/trace-charts.mjs   # snimke analitike → lib/chart-data.json
npm run deploy     # gh-pages (tek nakon odobrenja)
```

Kontakt forma treba `NEXT_PUBLIC_WEB3FORMS_KEY` u `.env.local` (vidi `.env.example` i `ODLUKE.md`).
Odluke i otvorena pitanja: `ODLUKE.md`. Dizajn: `DESIGN.md`.
