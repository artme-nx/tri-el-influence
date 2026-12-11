# ODLUKE — TRI EL INFLUENCE

Odluke donesene tijekom izrade (11. 12. 2026.) gdje zadatak nije bio jednoznačan, plus popis otvorenih pitanja.
Svi podaci na stranici dolaze iz `ZADATAK.md`; ništa nije izmišljeno.

## Proces i objava
- **Nije objavljeno na GitHub i nije pushano.** `ZADATAK.md` to izričito traži, iako opća pravila (`premium_web_stranice/CLAUDE.md`) inače traže repo + Pages odmah. Napravljen je samo lokalni git commit.
- Sve je pripremljeno za kasniju objavu: `next.config.ts` (statični izvoz, `basePath: /tri-el-influence` samo u produkciji, `trailingSlash`), `scripts/deploy.sh` i `npm run deploy`. Produkcijski build je provjeren lokalno pod `/tri-el-influence/`, bez 404 i bez JS grešaka.
- Radni folder ostaje `TRI_EL_INFLUENCE` (zadan zadatkom). Ime budućeg repoa: `tri-el-influence`.
- `materijali/` (originali do 6000 px) je u `.gitignore`: u repo idu samo optimizirane verzije iz `public/img`. Originali ostaju lokalno; `npm run images` ih ponovno generira.
- Impeccable (`/polish`, `/critique`) **nije instaliran** u ovom okruženju. Korišten je `frontend-design` skill, a polish i kritika napravljeni su ručno, preko screenshotova (desktop 1440 px, mobitel 390 px, reduced motion).

## Dizajn
- **Font: Jost** (variable, `latin-ext` zbog č/ć/š/ž/đ), jedna obitelj za sve. Najbliži je tankom geometrijskom verzalu iz loga i preuzima se samostalno preko `next/font` (bez poziva Googleu iz preglednika).
- **Magenta `#E501C8`** je uzorkovana pikselima s Instagram grafova na snimkama (najčešća vrijednost linije). Za sitan tekst koristi se svjetlija nijansa `#F25ADF` zbog kontrasta (7:1 na crnoj).
- Magenta se koristi **samo** za brojke, grafove i hover/dodir. Poruke o greškama u formi i označavanje teksta su zato neutralni (bijeli), a ne magenta.
- Podloga `#050505` („gotovo crna“), tekst `#F5F5F3`, sekundarni tekst sivi.
- Sve boje, fontovi, razmaci i trajanja animacija su u `design/tokens.json` (primitive → semantic → component), a `app/tokens.css` se generira s `npm run tokens`. Validator tokena (`scripts/validate-tokens.cjs`) ne nalazi hardkodiranih boja u CSS-u/komponentama. Iznimka je `themeColor` u metapodacima, jer meta oznaka ne može čitati CSS varijablu.
- Stilovi su BEM klase u `app/globals.css` koje čitaju tokene; Tailwind daje reset, utilityje (`sr-only`) i `@theme` mapiranje tokena. To je namjerno: stilovi ostaju na jednom mjestu i čitljivi.

## Hero
- **Monogram precrtan u SVG** mjerenjem piksela loga: 4 poteza („7“, vanjski dio E, srednja crta E, okomita crta). Debljina linije je u omjeru s originalom. Kosi rez na donjoj crti slova E (~5 px na 880 px) je izostavljen jer se na toj veličini ne vidi.
- Animacija: crtanje ~1,3 s, zatim let u navigaciju ~0,85 s. Sloj uvoda ima `pointer-events: none`, a „Kontakt“ u navigaciji je vidljiv od prve milisekunde, pa ništa ne blokira put do kontakta. Bez JS-a ili uz reduced motion logo je odmah u navigaciji. Sigurnosna mreža: nakon 4 s sve je vidljivo i ako JS zakaže.
- **Naslov (PRIJEDLOG):** „Influencer kampanje koje ljudi stvarno gledaju“, sažeto iz teksta klijenta. U kodu je označen s `PRIJEDLOG`.
- „700+“ je magenta (brojka), „influencera“ bijelo, a ispod stoji „u Republici Hrvatskoj“ (iz teksta klijenta).
- Uz glavni gumb „Pošaljite upit“ dodana je tiha poveznica „Pogledajte rezultate“.
- Na desktopu je fotografija pomaknuta udesno, tako da osoba nije iza teksta i brojke.

## Klijenti
- Popis točno kako je zadan, istim redoslijedom (7 stavki). „Udruga Roditelji za djecu“ i „Helena Ančić“ imaju rezultate, ali nisu na zadanom popisu klijenata, pa ih nisam dodao (TODO).
- „Kampanja za gradonačelnika Grada Zagreba“ i „Emisija Sport nedjeljom“ ostali su doslovno. U traci heroja piše kraće „Sport nedjeljom“.
- Desktop (miš): na hover ime postane magenta, a uz njega se pojavi rezultat + mali graf. Mobitel i tipkovnica: dodir ili Enter rasklapa rezultat ispod imena (`aria-expanded`). Klijenti bez brojke samo zasvijetle (na dodir ~1,2 s).
- Uz rezultat stoji poveznica „Detaljnije u rezultatima“ na odgovarajući blok.

## Rezultati
- **Krivulje su precrtane programski** (`scripts/trace-charts.mjs`): magenta pikseli → vrhovi po danima → `lib/chart-data.json`. Usporedba preklapanjem sa snimkama je dobra (oblik približan, kako je i traženo).
- **Hotel Phoenix — ista skala:** vrijednosti su očitane prema oznakama osi sa snimki (0 / 1,6 / 3,3 tis. „prije“, 0 / 16 / 32 tis. „poslije“), zatim obje krivulje idu na zajedničku skalu 0–32 tis. „Prije“ zato stoji nisko pri dnu.
- **Terme Jezerčica — ista skala:** mali grafovi na snimkama nemaju os. Visine su zato skalirane tako da zbroj dana odgovara ukupnoj brojci sa snimke (23.943 i 86.642). Os y nema brojčane oznake, da ne sugerira preciznost koje nema; uz graf piše da je oblik precrtan.
- „Prije“ je isprekidana i svjetlija linija, a „poslije“ puna linija koja se iscrtava pri skrolanju. Razlika ne ovisi samo o boji.
- X os je „1. dan – 30. dan“. Razdoblja na snimkama su različita (rujan / listopad–studeni), pa su krivulje poravnate po danima.
- **Okvir mobitela:** lijevo od ručke je „prije“, desno „poslije“. Radi mišem, dodirom (vodoravno povlačenje; okomito i dalje skrola stranicu) i tipkovnicom (strelice, Home/End, `role="slider"`). Kad okvir uđe u kadar, ručka se jednom lagano pomakne, da se vidi da je interaktivna. „Otvori snimke“ prikazuje obje snimke preko cijelog ekrana.
- **Tri velike brojke:** svaka zauzima jedan ekran i odbrojava se jednom, kad uđe u kadar. Konačna brojka je u HTML-u (SEO, čitači ekrana, bez JS-a), a širina se ne mijenja tijekom brojanja. Ispod je samo ime + „prikaza u 30 dana“, a za Helenu Ančić gramatički „prikaz u 30 dana“, kao u zadatku. Snimka se otvara klikom na „Pogledajte snimku analitike“.
- Brojke se ne zbrajaju, a druge brojke sa snimki (pratitelji, interakcije) nisu prepisane u tekst stranice. Cijele snimke su ipak vidljive kao dokaz, kako je zadatak tražio (TODO: potvrda klijenta).

## Galerija
- Svih 6 fotografija (i `web-04` iz heroja, jer je jedina široka fotografija s panela), miješani formati i visine, svaka s vlastitom brzinom parallaxa. Klik otvara prikaz preko cijelog ekrana sa strelicama i tipkama ←/→.
- Bez JS-a ili uz reduced motion galerija je obična vodoravna traka koja se povlači prstom ili trackpadom (bez pina).
- Alt tekstovi opisuju scenu bez imena; uz svaku fotografiju stoji `TODO[klijent]: tko je na fotografiji`.

## Kontakt i forma
- **Web3Forms** (ne Formspree): besplatan, bez registracije računa, ključ je vezan uz e-mail primatelja i smije biti javan u klijentskom kodu.
- Ključ je u varijabli `NEXT_PUBLIC_WEB3FORMS_KEY` (`.env.local`, predložak u `.env.example`). Dok ključa nema, forma ne šalje ništa, nego jasno upućuje na e-mail i telefon.
- Validacija je na hrvatskom (vlastite poruke umjesto poruka preglednika), s `aria-invalid` i `aria-describedby`. Ima i zamku za botove (honeypot).
- Umjesto obvezne kvačice za privolu, ispod gumba stoji kratka napomena s poveznicom na pravila privatnosti. Pravna osnova je odgovor na upit (čl. 6.1.b/f GDPR), a forma ima manje trenja.
- Telefon je click-to-call (`tel:+385995453255`).

## Footer, privatnost, kolačići
- Footer sadrži puni naziv, adresu, OIB, telefon, e-mail, poveznicu na pravila privatnosti i obavijest o kolačićima.
- **Kolačići: obavijest u footeru, ne banner.** Stranica ne postavlja kolačiće (nema analitike, fontovi su lokalni), pa privola nije potrebna, a banner bi samo smetao putu do kontakta. Ako se doda analitika ili Pixel, treba banner (TODO u kodu).
- Pravila privatnosti su zasebna stranica `/privatnost/`: voditelj obrade, podaci, svrha i osnova, Web3Forms kao izvršitelj, čuvanje, prava i AZOP, kolačići. Tekst nije pravni savjet i treba ga pregledati pravnik (TODO).

## SEO
- `title`, `description`, canonical, Open Graph i Twitter kartica, `og.jpg` 1200×630 (zatamnjena fotografija s panela + monogram + „700+ influencera u Hrvatskoj“), `robots.txt`, `sitemap.xml`, SVG favicon iz monograma, `lang="hr"`.
- JSON-LD `Organization`: naziv, pravni naziv, adresa, OIB (`taxID`), telefon, e-mail, logo. Bez `sameAs`, godine osnutka i ostalih nedostavljenih podataka.
- Apsolutni URL-ovi koriste `NEXT_PUBLIC_SITE_URL`, a zadano je `https://artme-nx.github.io/tri-el-influence`.

## Slike
- `scripts/optimize-images.mjs` (sharp) pravi AVIF + WebP u 3–4 širine i `lib/images.json` (dimenzije). `<picture>` sa `srcset`/`sizes`, eksplicitne `width`/`height` (bez pomicanja layouta) i lazy loading. Hero se učitava odmah (`fetchpriority=high`).
- Hero slika ima 17–47 KB (AVIF), ovisno o širini ekrana. Svi izvezeni oblici zajedno imaju 4,6 MB, a posjetitelj učitava samo jednu veličinu po slici.

---

## TODO (za klijenta / za sljedeći krug)
1. **Web3Forms ključ:** na https://web3forms.com upisati `helena.ancic.business@gmail.com` → ključ stiže na taj e-mail → `cp .env.example .env.local` → upisati `NEXT_PUBLIC_WEB3FORMS_KEY=...` → ponovno pokrenuti dev server ili build. Prije objave poslati jednu probnu poruku.
2. **Naslov heroja** (PRIJEDLOG) — potvrditi ili zamijeniti.
3. **Tko je na fotografijama** (6× `TODO[klijent]` u `lib/site.ts`); tada se mogu dodati potpisi i bolji alt tekstovi.
4. **Udruga Roditelji za djecu i Helena Ančić:** trebaju li i na popis klijenata?
5. **Snimke analitike:** potvrditi da smiju biti javno vidljive u cijelosti (na njima su i pratitelji i interakcije). Ako ne smiju, izrezati ih na dio s grafom.
6. **Pravila privatnosti:** pregled pravnika, datum stupanja na snagu, rok čuvanja podataka, naziv hostinga.
7. **Konačna domena** → `NEXT_PUBLIC_SITE_URL` (OG, canonical, JSON-LD, sitemap).
8. **Društvene mreže:** linkovi nisu dostavljeni, pa su izostavljeni.
9. **Objava:** kad kažeš — `gh repo create tri-el-influence --public --source . --push`, zatim `npm run deploy`, zatim ažurirati `LINK.txt`.
