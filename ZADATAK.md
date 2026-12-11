# TRI EL INFLUENCE — web stranica (zadatak za Claude Code)

Radni folder: ovaj folder. Materijali su u `./materijali` — pregledaj SVE slike prije nego kreneš
(logo, 6 fotografija `web-01..06.jpg`, 7 snimki Instagram analitike).

## Način rada
- Napravi CIJELU stranicu u jednom prolazu, bez stajanja i pitanja. Popravke radimo poslije.
- Gdje nešto nije jasno, donesi razumnu odluku i zapiši je u `ODLUKE.md`.
- Na kraju pokreni dev server i javi mi localhost adresu, popis odluka i popis TODO-ova.
- NE objavljuj na GitHub i ne pushaj dok ne kažem. Lokalni commit na kraju je u redu.
- Ako su dostupni, koristi skill `frontend-design` i Impeccable (`/polish` + `/critique`, javi ocjenu).

## Cilj
Jednostavna, ali impresivna one-page stranica na hrvatskom. Posjetitelj u par sekundi mora vidjeti:
tko su, s kim su radili i koje brojke postižu.
Redoslijed: HERO → KLIJENTI → REZULTATI → GALERIJA → O NAMA (kratko) → KONTAKT → footer.

## Podaci (jedini izvor istine — ništa ne izmišljaj)
TRI EL INFLUENCE d.o.o. za usluge
Ulica Božidara Špišića 17, 44000 Sisak
OIB: 01445223037
Mobitel: 099 545 3255
E-mail: helena.ancic.business@gmail.com

O tvrtki (tekst klijenta; smiješ skratiti, ne mijenjati smisao):
- Tvrtka za digitalni marketing specijalizirana isključivo za društvene mreže.
- Radimo isključivo na organski način, putem influencera. Pod sobom imamo više od 700 influencera
  u Republici Hrvatskoj, pa kampanje dolaze do pravih ljudi, a ne do kupljenih brojki.
- Gradimo profile, osmišljavamo sadržaj i vodimo kampanje koje ljudi stvarno gledaju, komentiraju
  i pamte. Svaki klijent dobiva pristup prilagođen njemu, a ne gotov predložak.

Klijenti i suradnje: Hotel Phoenix, Terme Jezerčica, Ivan Martić Ivica, Stanislav Krofak,
kampanja za gradonačelnika Grada Zagreba, Alfa Digital, emisija Sport nedjeljom.

Rezultati (točno ovako):
- Ivan Martić Ivica: 1.118.495 prikaza u 30 dana
- Hotel Phoenix, prije i poslije: s 42.282 na 361.997 pregleda (8,6×)
- Terme Jezerčica, prije i poslije: s 23.943 na 86.642 prikaza (3,6×)
- Helena Ančić: 2.768.121 prikaz u 30 dana
- Udruga Roditelji za djecu: 6.601.909 prikaza u 30 dana

## Dizajn
- Tamna podloga (gotovo crna), bijela tipografija, tanki široko razmaknuti verzal kao u logu, puno zraka.
- Jedna naglasna boja: magenta iz Instagram grafova na snimkama analitike. Samo za brojke, grafove i hover.
- Sve boje, fontovi i razmaci u design tokenima (CSS varijable).

### HERO
- Monogram iz loga (tanke bijele linije) iscrtava se liniju po liniju pri učitavanju (precrtaj ga kao SVG),
  zatim se smanji i ostane kao logo u navigaciji.
- Pozadina: `web-04.jpg` (široka fotografija s panela), zatamnjena.
- Jedna rečenica naslova (označi u kodu kao PRIJEDLOG), velika brojka „700+ influencera", gumb za kontakt.
- Pri dnu heroja traka s imenima klijenata koja polako klizi.

### KLIJENTI
- Popis imena u velikom tankom verzalu, jedno ispod drugog.
- Hover (na mobitelu dodir): ime zasvijetli magentom, a uz njega se pojavi rezultat i mali graf.
  Klijenti bez brojke (Krofak, gradonačelnik, Alfa Digital, Sport nedjeljom) samo zasvijetle.
- Ne skidaj logotipe klijenata s interneta.

### REZULTATI
1. Hotel Phoenix — glavni prikaz „prije i poslije":
   - obje krivulje precrtaj sa snimki (oblik približno) u ISTI graf na ISTOJ skali; „prije" ostaje nisko
     pri dnu, „poslije" se iscrtava pri skrolanju; uz to veliko „8,6×";
   - pored toga okvir mobitela sa stvarnim snimkama i ručkom za povlačenje između „prije" i „poslije".
2. Terme Jezerčica — isti princip, manji prikaz, „3,6×".
3. Tri velike brojke, svaka na svom ekranu, odbrojavaju se kad uđu u kadar:
   6.601.909 (Udruga Roditelji za djecu), 2.768.121 (Helena Ančić), 1.118.495 (Ivan Martić Ivica).
   Ispod svake samo ime i „prikaza u 30 dana"; stvarna snimka dostupna na klik.
- Ne zbrajaj brojke i ne prikazuj druge brojke sa snimki (pratitelji, interakcije) — čekamo potvrdu klijenta.

### GALERIJA
- Vodoravna traka: sekcija se zaključa (pin), fotografije klize ustranu dok se skrola.
- Miješani formati (položene i uspravne), lagani parallax različitim brzinama, klik otvara preko cijelog ekrana.
- Bez imena u potpisima: stavi `<!-- TODO[klijent]: tko je na fotografiji -->`.

### KONTAKT
- Forma (ime, e-mail, poruka) → helena.ancic.business@gmail.com preko Web3Forms ili Formspree;
  ključ ostavi kao varijablu i napiši mi što trebam napraviti. Telefon kao click-to-call.

### Footer
- Puni podaci tvrtke s OIB-om, pravila privatnosti (zasebna stranica, zbog forme), obavijest o kolačićima.

## Ne izmišljaj
Cijene, usluge kojih nema u tekstu, dodatne klijente, recenzije, nagrade, godinu osnutka, linkove na
društvene mreže. Gdje fali podatak: `<!-- TODO[klijent]: ... -->`.

## Tehnika
- Next.js (App Router, statični izvoz) + TypeScript + Tailwind; Lenis + GSAP ScrollTrigger.
- Pokret suzdržan; poštuj `prefers-reduced-motion`. Nijedan efekt ne smije usporiti učitavanje ni put do kontakta.
- Slike optimiziraj (WebP/AVIF, ispravne veličine; originali su do 6000 px). Logo je mali WebP — zato ga precrtaj u SVG.
- Mora savršeno raditi na mobitelu.
- SEO: title, description, Open Graph slika, JSON-LD Organization s točnim podacima.
- Napravi `LINK.txt` (zasad samo localhost i napomena da nije objavljeno).
