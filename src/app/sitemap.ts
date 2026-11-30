import type { MetadataRoute } from "next";
import { navLinks, siteConfig } from "@/config/site";

// Generated once at build time (required for static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const priority: Record<string, number> = { "/": 1, "/prawn-feed": 0.9, "/prawn-farms": 0.8, "/contact": 0.8 };
  return navLinks.map((l) => ({
    url: `${siteConfig.url}${l.href === "/" ? "/" : `${l.href}/`}`,
    lastModified: new Date(),
    changeFrequency: l.href === "/prawn-feed" ? "weekly" : "monthly",
    priority: priority[l.href] ?? 0.7,
  }));
}
