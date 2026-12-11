// Pretvara originale iz ./materijali u AVIF + WebP u nekoliko širina (public/img)
// i piše manifest lib/images.json (dimenzije + dostupne širine).
// Pokretanje: npm run images
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

const SRC = "materijali/";
const OUT = "public/img/";
mkdirSync(OUT, { recursive: true });

const jobs = [
  // name, source file, target widths
  ["hero", "web-04.jpg", [750, 1200, 1800, 2560]],
  ["web-01", "web-01.jpg", [640, 1000, 1320]],
  ["web-02", "web-02.jpg", [640, 1000, 1320]],
  ["web-03", "web-03.jpg", [640, 1000, 1600, 2200]],
  ["web-04", "web-04.jpg", [640, 1000, 1600, 2400]],
  ["web-05", "web-05.jpg", [640, 1000, 1600, 2200]],
  ["web-06", "web-06.jpg", [640, 1000, 1600, 2200]],
  ["phoenix-prije", "hotel-phoenix-prije.jpg", [420, 720, 1320]],
  ["phoenix-poslije", "hotel-phoenix-poslije.jpg", [420, 720, 1320]],
  ["terme-prije", "terme-jezercica-prije.jpg", [420, 720, 1320]],
  ["terme-poslije", "terme-jezercica-poslije.jpg", [420, 720, 1320]],
  ["udruga", "udruga-roditelji-za-djecu-nova.jpg", [420, 720, 1320]],
  ["helena", "helena-ancic-nova.jpg", [420, 720, 1320]],
  ["ivica", "ivan-martic-ivica.jpg", [420, 720, 1320]],
];

const manifest = {};
for (const [name, file, widths] of jobs) {
  const meta = await sharp(SRC + file).rotate().metadata();
  const W = meta.autoOrient?.width ?? meta.width;
  const H = meta.autoOrient?.height ?? meta.height;
  const ws = widths.filter((w) => w <= W);
  for (const w of ws) {
    const base = sharp(SRC + file).rotate().resize({ width: w });
    await base.clone().avif({ quality: 52, effort: 5 }).toFile(`${OUT}${name}-${w}.avif`);
    await base.clone().webp({ quality: 78 }).toFile(`${OUT}${name}-${w}.webp`);
  }
  manifest[name] = { w: W, h: H, widths: ws };
  console.log(name, W + "x" + H, ws.join(","));
}

// Open Graph slika 1200x630: zatamnjena fotografija s panela + monogram
const mono = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#050505" fill-opacity="0.62"/>
  <g transform="translate(96 150) scale(0.27)" fill="none" stroke="#F4F4F2" stroke-width="32" stroke-linejoin="miter" stroke-miterlimit="10">
    <path d="M0 15H294V833"/><path d="M799 15H381V818H818"/><path d="M398 408H796"/><path d="M861 0V833"/>
  </g>
  <text x="96" y="430" fill="#F4F4F2" font-family="Helvetica Neue, Helvetica, Arial" font-weight="200" font-size="34" letter-spacing="14">TRI EL INFLUENCE</text>
  <text x="96" y="490" fill="#E501C8" font-family="Helvetica Neue, Helvetica, Arial" font-weight="200" font-size="30" letter-spacing="3">700+ influencera u Hrvatskoj</text>
</svg>`;
await sharp(SRC + "web-04.jpg")
  .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
  .modulate({ saturation: 0.85 })
  .composite([{ input: Buffer.from(mono) }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile("public/og.jpg");

writeFileSync("lib/images.json", JSON.stringify(manifest, null, 1) + "\n");
console.log("ok");
