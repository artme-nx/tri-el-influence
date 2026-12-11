// Precrtava magenta krivulje sa snimki Instagram analitike u nizove dnevnih vrijednosti.
// Pokretanje: node scripts/trace-charts.mjs  → piše lib/chart-data.json
// Oblik je približan (rekonstrukcija iz piksela), ne službeni izvoz podataka.
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const M = "materijali/";
const isMag = (r, g, b) => r > 170 && g < 110 && b > 150 && r - g > 100;
const isFill = (r, g, b) => r > 225 && b > 225 && g < 238 && r - g > 10 && !isMag(r, g, b);

async function load(f) {
  const { data, info } = await sharp(M + f).raw().toBuffer({ resolveWithObject: true });
  return { W: info.width, C: info.channels, data };
}

/** Vrhovi krivulje: N jednako razmaknutih točaka između prvog i zadnjeg magenta stupca. */
async function trace(f, { x0, x1, y0, y1, n }) {
  const img = await load(f);
  const px = (x, y) => { const i = (y * img.W + x) * img.C; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
  const col = (x) => { const ys = []; for (let y = y0; y <= y1; y++) if (isMag(...px(x, y))) ys.push(y); return ys; };
  let first = x0, last = x1;
  while (first < x1 && col(first).length === 0) first++;
  while (last > x0 && col(last).length === 0) last--;
  // debljina linije = medijan visine stupca
  const runs = []; for (let x = first; x <= last; x++) { const c = col(x); if (c.length) runs.push(c.length); }
  runs.sort((a, b) => a - b); const half = runs[Math.floor(runs.length * 0.25)] / 2;
  const centre = (x) => { const c = col(Math.round(x)); return c.length ? (c[0] + c[c.length - 1]) / 2 : null; };
  const step = (last - first) / (n - 1);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(first + i * step);
    let ys = []; for (let dx = -2; dx <= 2; dx++) ys.push(...col(Math.min(last, Math.max(first, x + dx))));
    ys.sort((a, b) => a - b);
    const top = ys[0], bot = ys[ys.length - 1];
    const l = i > 0 ? centre(first + (i - 0.5) * step) : null;
    const r = i < n - 1 ? centre(first + (i + 0.5) * step) : null;
    const mid = (top + bot) / 2;
    let y = mid;
    const nb = [l, r].filter((v) => v !== null);
    if (nb.every((v) => v > mid)) y = top + half;          // vrh
    else if (nb.every((v) => v < mid)) y = bot - half;     // dolina
    else if (i === 0 || i === n - 1) y = nb[0] > mid ? top + half : bot - half;
    pts.push(y);
  }
  // dno ispune (bazna linija sparklinea)
  let base = 0;
  for (let x = first + 5; x < last - 5; x += 3) for (let y = y1 + 40; y > y0; y--) if (isFill(...px(x, y)) || isMag(...px(x, y))) { base = Math.max(base, y); break; }
  return { pts, base, first, last };
}

const round = (v) => Math.max(0, Math.round(v));

// Hotel Phoenix: velika tablica s osima (0 na y=1454, vrh mreže na y=1080)
const AX0 = 1454, AXTOP = 1080;
async function axisSeries(f, top, n) {
  const { pts } = await trace(f, { x0: 140, x1: 1250, y0: 1070, y1: 1460, n });
  return pts.map((y) => round(((AX0 - y) / (AX0 - AXTOP)) * top));
}
// Sparklinei bez osi: visine skaliramo tako da zbroj dana = ukupna brojka sa snimke
async function areaSeries(f, total, n) {
  const { pts, base } = await trace(f, { x0: 85, x1: 600, y0: 940, y1: 1200, n });
  const h = pts.map((y) => Math.max(0, base - y));
  const k = total / h.reduce((a, b) => a + b, 0);
  return { values: h.map((v) => round(v * k)), base };
}

const out = {
  phoenix: {
    before: await axisSeries("hotel-phoenix-prije.jpg", 3300, 30),
    after: await axisSeries("hotel-phoenix-poslije.jpg", 32000, 30),
  },
  terme: {
    before: (await areaSeries("terme-jezercica-prije.jpg", 23943, 31)).values,
    after: (await areaSeries("terme-jezercica-poslije.jpg", 86642, 30)).values,
  },
  ivica: (await areaSeries("ivan-martic-ivica.jpg", 1118495, 30)).values,
  helena: (await areaSeries("helena-ancic-nova.jpg", 2768121, 30)).values,
  udruga: (await areaSeries("udruga-roditelji-za-djecu-nova.jpg", 6601909, 30)).values,
};
writeFileSync("lib/chart-data.json", JSON.stringify(out, null, 1) + "\n");
console.log(JSON.stringify(out));
