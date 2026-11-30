"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { growthStages } from "@/data/growth";
import { getCategory } from "@/data/products";
import { Prawn3D } from "@/components/three/Scenes";

/** Interactive 3D prawn with growth-stage selector linking to the right feed category. */
export function PrawnStages() {
  const [active, setActive] = useState(2);
  const stage = growthStages[active];
  const cat = getCategory(stage.feedCategory);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative">
        <div className="pointer-events-none absolute inset-6 rounded-full bg-aqua-500/20 blur-3xl" />
        <Prawn3D
          size={stage.size}
          className="h-[340px] sm:h-[440px] lg:h-[520px]"
          fallback={
            <Image src="/images/prawn-single.jpg" alt="A live white prawn" fill sizes="(min-width:1024px) 55vw, 100vw" className="rounded-[32px] object-cover opacity-80" />
          }
        />
        <p className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/70 backdrop-blur [@media(pointer:fine)]:flex">
          <MousePointer2 className="h-3.5 w-3.5" /> Drag to rotate the 3D prawn
        </p>
      </div>

      <div>
        <ol className="space-y-3" aria-label="Prawn growth stages">
          {growthStages.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`group flex w-full items-start gap-4 rounded-3xl border p-5 text-left transition-all duration-500 ease-out-expo ${
                    on ? "border-aqua-400/50 bg-white/10 shadow-[0_20px_40px_-25px_rgba(27,179,201,0.6)]" : "border-white/10 hover:border-white/25 hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold transition-colors ${
                      on ? "bg-linear-to-br from-aqua-400 to-fresh-500 text-navy-950" : "bg-white/10 text-white/70"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-lg font-semibold text-white">{s.name}</span>
                    <span
                      className={`grid transition-all duration-500 ease-out-expo ${on ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <span className="overflow-hidden text-[15px] leading-relaxed text-white/70">{s.description}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        {cat && (
          <Link
            href={`/prawn-feed?category=${cat.id}`}
            className="group mt-6 flex items-center justify-between gap-4 rounded-3xl bg-white p-5 text-navy-900 transition-transform duration-500 ease-out-expo hover:-translate-y-1"
          >
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-ink">Recommended feed</span>
              <span className="mt-1 flex items-center gap-2 font-display text-lg font-bold">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: cat.color }} /> {cat.name}
              </span>
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-900 text-white transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
