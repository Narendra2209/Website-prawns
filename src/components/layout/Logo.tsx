import Link from "next/link";
import { Shrimp } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`} aria-label={`${siteConfig.name} — home`}>
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[14px] bg-linear-to-br from-ocean-700 via-ocean-500 to-aqua-500 shadow-[0_8px_20px_-8px_rgba(17,115,180,0.8)] transition-transform duration-500 ease-out-expo group-hover:rotate-[-6deg]">
        <Shrimp className="h-6 w-6 text-white" strokeWidth={2.1} />
        <span className="absolute inset-x-0 bottom-0 h-2.5 bg-fresh-500/70 [clip-path:polygon(0_45%,15%_15%,30%_45%,45%_15%,60%_45%,75%_15%,90%_45%,100%_25%,100%_100%,0_100%)]" />
      </span>
      <span className="leading-none">
        <span
          className={`block whitespace-nowrap font-display text-[1.18rem] font-bold tracking-tight transition-colors ${
            tone === "light" ? "text-white" : "text-navy-900"
          }`}
        >
          {siteConfig.name}
        </span>
        <span
          className={`mt-1 block whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
            tone === "light" ? "text-aqua-200/90" : "text-ocean-600"
          }`}
        >
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
