import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Build the whole site as plain static files in /out (for static hosting such as Render Static Sites).
  output: "export",
  // Pages are written as /about/index.html, which every static host can serve at /about.
  trailingSlash: true,
  images: {
    // Static hosting has no image-resizing server, so images are served as-is.
    unoptimized: true,
  },
  // three.js ships modern ESM; let Next transpile it for older mobile browsers.
  transpilePackages: ["three"],
};

export default nextConfig;
