// Jedini izvor podataka za stranicu (prepisano iz ZADATAK.md — ništa izmišljeno).
import chart from "./chart-data.json";

export const COMPANY = {
  brand: "TRI EL INFLUENCE",
  legalName: "TRI EL INFLUENCE d.o.o. za usluge",
  shortLegalName: "TRI EL INFLUENCE d.o.o.",
  street: "Ulica Božidara Špišića 17",
  postalCode: "44000",
  city: "Sisak",
  country: "Hrvatska",
  oib: "01445223037",
  phoneDisplay: "099 545 3255",
  phoneHref: "tel:+385995453255",
  phoneIntl: "+385995453255",
  email: "helena.ancic.business@gmail.com",
} as const;

// TODO[klijent]: konačna domena (zasad pretpostavljena GitHub Pages adresa); postaviti NEXT_PUBLIC_SITE_URL
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://artme-nx.github.io/tri-el-influence").replace(/\/$/, "");

export const NAV = [
  { href: "#klijenti", label: "Klijenti" },
  { href: "#rezultati", label: "Rezultati" },
  { href: "#galerija", label: "Galerija" },
  { href: "#o-nama", label: "O nama" },
] as const;

/** Rezultati — brojke točno kako ih je klijent zadao. */
export const RESULTS = {
  phoenix: {
    name: "Hotel Phoenix",
    before: 42282,
    after: 361997,
    multiplier: "8,6×",
    unit: "pregleda",
    series: chart.phoenix,
    shots: { before: "phoenix-prije", after: "phoenix-poslije" },
  },
  terme: {
    name: "Terme Jezerčica",
    before: 23943,
    after: 86642,
    multiplier: "3,6×",
    unit: "prikaza",
    series: chart.terme,
    shots: { before: "terme-prije", after: "terme-poslije" },
  },
  big: [
    { id: "udruga", name: "Udruga Roditelji za djecu", value: 6601909, label: "prikaza u 30 dana", shot: "udruga" },
    // „prikaz“ (jednina) — gramatički uz broj koji završava na 1, kao u zadatku
    { id: "helena", name: "Helena Ančić", value: 2768121, label: "prikaz u 30 dana", shot: "helena" },
    { id: "ivica", name: "Ivan Martić Ivica", value: 1118495, label: "prikaza u 30 dana", shot: "ivica" },
  ],
} as const;

export type ClientResult =
  | { kind: "compare"; before: number; after: number; unit: string; multiplier: string; series: { before: number[]; after: number[] } }
  | { kind: "single"; value: number; label: string; series: number[] };

export type Client = { name: string; result?: ClientResult; anchor?: string };

/** Klijenti i suradnje — redoslijed iz zadatka. */
// TODO[klijent]: trebaju li „Udruga Roditelji za djecu“ i „Helena Ančić“ (imaju rezultate) biti i na ovom popisu?
export const CLIENTS: Client[] = [
  {
    name: "Hotel Phoenix",
    anchor: "#rezultat-phoenix",
    result: { kind: "compare", ...pick(RESULTS.phoenix) },
  },
  {
    name: "Terme Jezerčica",
    anchor: "#rezultat-terme",
    result: { kind: "compare", ...pick(RESULTS.terme) },
  },
  {
    name: "Ivan Martić Ivica",
    anchor: "#rezultat-ivica",
    result: { kind: "single", value: 1118495, label: "prikaza u 30 dana", series: chart.ivica },
  },
  { name: "Stanislav Krofak" },
  { name: "Kampanja za gradonačelnika Grada Zagreba" },
  { name: "Alfa Digital" },
  { name: "Emisija Sport nedjeljom" },
];

function pick(r: typeof RESULTS.phoenix | typeof RESULTS.terme) {
  return {
    before: r.before,
    after: r.after,
    unit: r.unit,
    multiplier: r.multiplier,
    series: { before: [...r.series.before], after: [...r.series.after] },
  };
}

/** Imena za traku u heroju (kratki oblici istih suradnji). */
export const MARQUEE = [
  "Hotel Phoenix",
  "Terme Jezerčica",
  "Ivan Martić Ivica",
  "Stanislav Krofak",
  "Kampanja za gradonačelnika Grada Zagreba",
  "Alfa Digital",
  "Sport nedjeljom",
];

/** Galerija — miješani formati. Opisi su neutralni dok klijent ne potvrdi tko je na fotografijama. */
export const GALLERY = [
  // TODO[klijent]: tko je na fotografiji (grupna fotografija ispred panoa)
  { img: "web-05", alt: "Grupna fotografija pet osoba ispred panoa na događanju", height: 1, offset: 0, speed: 0.12 },
  // TODO[klijent]: tko je na fotografiji (govornica na panelu, u fotelji s mikrofonom)
  { img: "web-04", alt: "Govornica u fotelji s mikrofonom tijekom panel-razgovora", height: 0.74, offset: 0.08, speed: 0.2 },
  // TODO[klijent]: tko je na fotografiji (snimanje, crveno-bijela kutija)
  { img: "web-02", alt: "Nasmijana djevojka na snimanju sadržaja, uz rasvjetu za studio", height: 0.86, offset: 0.14, speed: 0.08 },
  // TODO[klijent]: tko je na fotografiji (predavačica ispred publike)
  { img: "web-01", alt: "Predavačica ispred publike na događanju", height: 0.62, offset: 0.02, speed: 0.16 },
  // TODO[klijent]: tko je na fotografiji (govornica s mikrofonom, krupni plan)
  { img: "web-03", alt: "Govornica s mikrofonom u krupnom planu", height: 0.92, offset: 0.05, speed: 0.1 },
  // TODO[klijent]: tko je na fotografiji (gošća događanja s mobitelom)
  { img: "web-06", alt: "Gošća događanja s mobitelom u ruci", height: 0.8, offset: 0.18, speed: 0.18 },
] as const;
