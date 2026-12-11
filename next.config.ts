import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Assets are pre-optimised WebP files, so the image optimiser is skipped.
  images: { unoptimized: true },
  output: "export",
  assetPrefix: "./",
};

export default nextConfig;
