# Design System — TRI EL INFLUENCE

One-page na hrvatskom za agenciju za influencer marketing. Posjetitelj u par sekundi treba vidjeti
**tko su** (monogram + 700+ influencera), **s kim su radili** (popis klijenata) i **koje brojke postižu** (rezultati).

## Koncept
Logo je sastavljen od tankih bijelih linija na crnom. Stranica nastavlja taj jezik: crna podloga, tanki,
široko razmaknuti verzal i puno zraka. Jedina boja je magenta s Instagram grafova klijenata. Ona se pojavljuje
samo tamo gdje su brojke i krivulje, pa je boja istovremeno i dokaz.

Element koji se pamti: monogram koji se iscrtava potez po potez i sleti u navigaciju, te krivulja „poslije“
koja se iscrtava iznad niske krivulje „prije“, na istoj skali.

## Tokeni (tri sloja)
- Izvor: `design/tokens.json` → `npm run tokens` → `app/tokens.css` (ne uređivati ručno).
- **Primitive:** `ink` (crne), `paper` (bijele/sive), `magenta` (`#E501C8`, `#F25ADF` za sitan tekst), font, težine, tracking, razmaci, pokret, radijusi.
- **Semantic:** `--background`, `--foreground(-muted/-subtle)`, `--line`, `--accent`, `--accent-text`, `--gutter`, `--section-space`, `--stack-*`, `--ease-*`, `--duration-*`…
- **Component:** `--nav-*`, `--intro-*`, `--hero-*`, `--marquee-*`, `--clients-*`, `--result-*`, `--chart-*`, `--phone-*`, `--gallery-*`, `--button-*`, `--field-*`.

## Tipografija
Jost (variable), jedna obitelj:
- display: težina 200, VERZAL, tracking 0.14–0.24em (logo 0.42em)
- tijelo: težina 300, 1–1.125rem, prored 1.65, širina retka ≤ 34rem
- brojke: težina 200, lining + tabular

## Pravila boje
- Magenta = brojke, grafovi, hover/dodir. Ništa drugo (ni greške, ni označavanje teksta).
- Bijela na crnoj za sav tekst; sivi tonovi za sekundarno; linije `#262626`.

## Pokret
- Lenis (glatki skrol) + GSAP ScrollTrigger.
- Jedan orkestrirani trenutak na učitavanju (monogram), zatim samo pokret koji nosi informaciju:
  iscrtavanje krivulje „poslije“, odbrojavanje brojki, pin galerije s parallaxom.
- `prefers-reduced-motion`: bez uvoda, bez pina i bez brojanja; sve je odmah vidljivo.

## Datoteke
- `app/globals.css` — komponente (BEM), prijelomi, pokret
- `components/*` — sekcije; `components/results/*` — grafovi, okvir mobitela, velike brojke
- `lib/site.ts` — svi podaci (jedini izvor istine); `lib/chart-data.json` — precrtane krivulje
- `scripts/trace-charts.mjs`, `scripts/optimize-images.mjs`, `scripts/generate-tokens.cjs`, `scripts/validate-tokens.cjs`
