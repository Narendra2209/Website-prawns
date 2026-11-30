"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}

export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const item = items[index];
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      setZoom(false);
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      prevFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  if (!item) return null;

  const moveOrigin = (clientX: number, clientY: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setOrigin(`${((clientX - r.left) / r.width) * 100}% ${((clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${items.length}: ${item.caption}`}
      className="fixed inset-0 z-[70] flex flex-col bg-navy-950/95 backdrop-blur-md animate-[fade-up_0.4s_var(--ease-out-expo)_both]"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-6" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm font-semibold text-white/70">
          {index + 1} / {items.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
          >
            {zoom ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            aria-label="Close gallery"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="relative mx-auto w-full max-w-6xl flex-1 overflow-hidden px-4 sm:px-16"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current || zoom) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div
          className={`relative h-full w-full transition-transform duration-500 ease-out-expo ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}
          onClick={(e) => {
            moveOrigin(e.clientX, e.clientY, e.currentTarget);
            setZoom((z) => !z);
          }}
          onMouseMove={(e) => zoom && moveOrigin(e.clientX, e.clientY, e.currentTarget)}
        >
          <Image key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" priority />
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25 sm:left-3"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25 sm:right-3"
          aria-label="Next image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-4 py-5 text-center sm:px-6" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-lg font-semibold text-white">{item.caption}</p>
        <p className="mt-1 text-sm text-white/55">Tap the image to zoom · Swipe or use arrow keys to browse</p>
      </div>
    </div>
  );
}
