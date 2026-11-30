"use client";

import { useMemo, useState, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Search, X, PackageSearch } from "lucide-react";
import { productCategories, products, getCategory } from "@/data/products";
import { whatsappMessages } from "@/config/site";
import { ProductCard } from "./ProductCard";
import { WhatsAppButton } from "@/components/ui/Button";

export function ProductCatalog() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const initial = searchParams.get("category");
  const [category, setCategory] = useState<string>(
    initial && productCategories.some((c) => c.id === initial) ? initial : "all",
  );
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  // keep the URL in sync so filtered views can be shared
  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    const next = `${pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [category, query, pathname]);

  // react to footer / home links that change ?category while on this page
  useEffect(() => {
    const c = searchParams.get("category");
    if (c && productCategories.some((x) => x.id === c)) setCategory(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get("category")]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const cat = getCategory(p.category)?.name ?? "";
      return [p.name, p.feedType, p.pelletSize, p.stage, p.description, cat, ...p.packaging, ...p.highlights]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [category, query]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: products.length };
    productCategories.forEach((c) => (m[c.id] = products.filter((p) => p.category === c.id).length));
    return m;
  }, []);

  const tabs = [{ id: "all", name: "All Products", color: "#071a2c" }, ...productCategories];

  return (
    <div>
      <div className="sticky top-[76px] z-30 -mx-4 border-b border-navy-900/5 bg-white/90 px-4 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-3xl sm:border sm:px-5 sm:shadow-[0_20px_40px_-30px_rgba(7,26,44,0.4)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Product categories" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
            {tabs.map((t) => {
              const active = category === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(t.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "border-transparent bg-navy-900 text-white shadow-[0_10px_20px_-12px_rgba(7,26,44,0.8)]"
                      : "border-navy-900/10 bg-white text-navy-900 hover:border-navy-900/30"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: active && t.id === "all" ? "#4cc9da" : t.color }} />
                  {t.name}
                  <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/15" : "bg-mist text-slate-ink"}`}>
                    {counts[t.id]}
                  </span>
                </button>
              );
            })}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-ink" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search feed, pellet size, stage…"
              className="h-12 w-full rounded-full border border-navy-900/10 bg-mist pl-11 pr-10 text-[15px] text-navy-900 outline-none transition placeholder:text-slate-ink/70 focus:border-aqua-500 focus:bg-white focus:ring-4 focus:ring-aqua-500/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-ink hover:bg-navy-900/5"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <p className="mt-8 text-sm text-slate-ink" aria-live="polite">
        Showing <strong className="text-navy-900">{filtered.length}</strong> of {products.length} products
        {category !== "all" && (
          <>
            {" "}
            in <strong className="text-navy-900">{getCategory(category)?.name}</strong>
          </>
        )}
        {query.trim() && (
          <>
            {" "}
            for “<strong className="text-navy-900">{query.trim()}</strong>”
          </>
        )}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="animate-fade-up">
              <ProductCard product={p} category={getCategory(p.category)} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-[28px] border border-dashed border-navy-900/15 bg-mist px-6 py-16 text-center">
          <PackageSearch className="h-10 w-10 text-ocean-500" />
          <h3 className="mt-4 text-xl font-bold text-navy-900">No products match your search</h3>
          <p className="mt-2 max-w-md text-slate-ink">
            Try a different word or category — or ask us directly. We&apos;ll help you find the right feed.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="h-12 rounded-full border border-navy-900/15 bg-white px-6 font-semibold text-navy-900 hover:border-ocean-500"
            >
              Show all products
            </button>
            <WhatsAppButton
              message={
                query.trim()
                  ? `Hello, I am looking for prawn feed: "${query.trim()}". Please share details and prices.`
                  : whatsappMessages.general
              }
              label="Ask on WhatsApp"
            />
          </div>
        </div>
      )}
    </div>
  );
}
