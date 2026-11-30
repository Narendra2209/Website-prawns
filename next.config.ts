import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // three.js ships modern ESM; let Next transpile it for older mobile browsers.
  transpilePackages: ["three"],
};

export default nextConfig;
