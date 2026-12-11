import images from "./images.json";

export type ImageName = keyof typeof images;
export const IMAGES = images as Record<ImageName, { w: number; h: number; widths: number[] }>;

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Putanja do statične datoteke iz /public, s basePathom u produkciji. */
export const asset = (path: string) => `${BASE}${path}`;

/** Hrvatski zapis brojeva: 1.118.495 */
export const formatHr = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const srcSet = (name: ImageName, ext: "avif" | "webp") =>
  IMAGES[name].widths.map((w) => `${asset(`/img/${name}-${w}.${ext}`)} ${w}w`).join(", ");

export const largest = (name: ImageName, ext: "avif" | "webp" = "webp") => {
  const ws = IMAGES[name].widths;
  return asset(`/img/${name}-${ws[ws.length - 1]}.${ext}`);
};

export const fallback = (name: ImageName) => {
  const ws = IMAGES[name].widths;
  const w = ws.find((x) => x >= 1000) ?? ws[ws.length - 1];
  return asset(`/img/${name}-${w}.webp`);
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
