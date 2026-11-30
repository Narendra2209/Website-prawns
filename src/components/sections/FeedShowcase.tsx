"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { MousePointer2 } from "lucide-react";
import { productCategories, products } from "@/data/products";
import { siteConfig } from "@/config/site";
import { Feed3D, type BagVariant } from "@/components/three/Scenes";

/** 3D feed bag that cycles through the product categories; visitors can pick one. */
export function FeedShowcase({ tone = "light", className = "h-[420px]" }: { tone?: "light" | "dark"; className?: string }) {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % productCategories.length), 5000);
    return () => clearInterval(t);
  }, [auto]);

  const cat = productCategories[idx];
  const variant = useMemo<BagVariant>(() => {
    const p = products.find((x) => x.category === cat.id && x.featured) ?? products.find((x) => x.category === cat.id);
    const weight = [...(p?.packaging ?? [])].reverse().find((s) => /\d/.test(s)) ?? "25 kg";
    return {
      brand: siteConfig.name,
      name: p?.name ?? cat.name,
      category: cat.name,
      pellet: p?.pelletSize ?? "",
      color: cat.color,
      weight,
    };
  }, [cat]);

  const dark = tone === "dark";

  return (
    <div className="relative flex h-full flex-col">
      <div className="relative flex-1">
        <Feed3D
          variant={variant}
          className={className}
          shadowColor={dark ? "#000000" : "#071a2c"}
          fallback={<Image src="/images/feed-pellets.jpg" alt="Prawn feed pellets" fill loading={dark ? "eager" : "lazy"} sizes="(min-width:1024px) 40vw, 100vw" className="rounded-[28px] object-cover" />}
        />
        <p
          className={`pointer-events-none absolute left-1/2 top-3 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur [@media(pointer:fine)]:flex ${
            dark ? "border border-white/15 bg-white/5 text-white/70" : "border border-navy-900/10 bg-white/70 text-slate-ink"
          }`}
        >
          <MousePointer2 className="h-3.5 w-3.5" /> Drag to turn the bag
        </p>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a feed category to preview">
        {productCategories.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setAuto(false);
            }}
            aria-pressed={i === idx}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 ${
              i === idx
                ? dark
                  ? "border-transparent bg-white text-navy-900"
                  : "border-transparent bg-navy-900 text-white"
                : dark
                  ? "border-white/15 text-white/75 hover:border-white/40"
                  : "border-navy-900/10 bg-white text-navy-900 hover:border-navy-900/30"
            }`}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
            {c.short}
          </button>
        ))}
      </div>
    </div>
  );
}
