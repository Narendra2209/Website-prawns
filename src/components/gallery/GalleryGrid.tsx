"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { galleryCategories, type GalleryItem } from "@/data/gallery";
import { Lightbox } from "./Lightbox";

interface GalleryGridProps {
  items: GalleryItem[];
  showFilters?: boolean;
}

export function GalleryGrid({ items, showFilters = true }: GalleryGridProps) {
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(() => (category === "all" ? items : items.filter((i) => i.category === category)), [category, items]);
  const usedCategories = galleryCategories.filter((c) => items.some((i) => i.category === c.id));

  return (
    <div>
      {showFilters && (
        <div role="tablist" aria-label="Gallery categories" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {[{ id: "all", name: "All Photos" }, ...usedCategories].map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "border-transparent bg-linear-to-r from-ocean-600 to-aqua-500 text-white shadow-[0_10px_24px_-12px_rgba(17,115,180,0.8)]"
                    : "border-navy-900/10 bg-white text-navy-900 hover:border-navy-900/30"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      )}

      <ul className="grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-3 lg:auto-rows-[220px] lg:grid-cols-4">
        {visible.map((item, i) => (
          <li
            key={`${category}-${item.src}-${i}`}
            className={`animate-fade-up ${item.span === "tall" ? "row-span-2" : ""} ${item.span === "wide" ? "col-span-2" : ""} ${
              item.span === "big" ? "col-span-2 row-span-2" : ""
            }`}
            style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-[22px] bg-mist text-left"
              aria-label={`Open image: ${item.caption}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute right-3 top-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/90 text-navy-900 opacity-0 transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-aqua-200">
                  {galleryCategories.find((c) => c.id === item.category)?.name}
                </span>
                <span className="mt-1 block font-display text-sm font-semibold leading-snug text-white sm:text-base">
                  {item.caption}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && <Lightbox items={visible} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />}
    </div>
  );
}
