import type { NextConfig } from "next";

// Statični izvoz za GitHub Pages (servira se na /tri-el-influence/).
// basePath vrijedi samo za produkcijski build; lokalno je stranica na korijenu.
const basePath = process.env.NODE_ENV === "production" ? "/tri-el-influence" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
