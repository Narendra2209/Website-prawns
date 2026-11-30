"use client";

import Image from "next/image";
import { useMemo } from "react";
import { MousePointer2 } from "lucide-react";
import { activeSolutions } from "@/data/solutions";
import { HOTSPOT_POSITIONS } from "@/components/three/hotspots";
import { PondCutaway3D, type Hotspot } from "@/components/three/Scenes";

/** 3D pond cross-section; numbered hotspots jump to each solution on the page. */
export function PondExplorer() {
  const hotspots = useMemo<Hotspot[]>(
    () =>
      activeSolutions
        .map((s, i) => ({ id: s.id, number: i + 1, title: s.title, position: HOTSPOT_POSITIONS[s.id] }))
        .filter((h): h is Hotspot => Boolean(h.position)),
    [],
  );

  const select = (id: string) => {
    document.getElementById(`solution-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-[32px] border border-navy-900/5 bg-linear-to-b from-aqua-50 via-white to-mist">
        <PondCutaway3D
          hotspots={hotspots}
          onSelect={select}
          className="h-[380px] sm:h-[480px] lg:h-[560px]"
          fallback={<Image src="/images/pond-aerators.jpg" alt="Paddlewheel aerators in a prawn pond" fill sizes="100vw" className="object-cover" />}
        />
        <p className="pointer-events-none absolute left-4 top-4 hidden items-center gap-2 rounded-full border border-navy-900/10 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-ink backdrop-blur [@media(pointer:fine)]:flex">
          <MousePointer2 className="h-3.5 w-3.5" /> Drag to look around · click a number
        </p>
      </div>
      <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {hotspots.map((h) => (
          <li key={h.id}>
            <button
              type="button"
              onClick={() => select(h.id)}
              className="flex h-full w-full items-center gap-3 rounded-2xl border border-navy-900/8 bg-white px-3.5 py-3 text-left text-sm font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:border-aqua-500 hover:shadow-[0_12px_24px_-16px_rgba(17,115,180,0.6)]"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-linear-to-br from-ocean-600 to-aqua-500 text-xs font-bold text-white">
                {h.number}
              </span>
              {h.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
