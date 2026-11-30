"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export interface SceneRenderArgs {
  /** True while the scene is on screen — scenes pause rendering when false */
  active: boolean;
  /** Visitor prefers reduced motion: render statically */
  reducedMotion: boolean;
  /** Touch / coarse pointer device: no drag-to-rotate so page scrolling stays smooth */
  coarsePointer: boolean;
  /** Call once the first frame is drawn so the fallback can fade out */
  onReady: () => void;
}

interface Lazy3DProps {
  /** Static content shown before the 3D scene loads, and kept if WebGL isn't available */
  fallback?: ReactNode;
  className?: string;
  rootMargin?: string;
  children: (args: SceneRenderArgs) => ReactNode;
}

/**
 * Mounts a 3D canvas only when it scrolls near the viewport, pauses it when off-screen,
 * and falls back to static content when WebGL is unavailable.
 */
export function Lazy3D({ fallback, className = "", rootMargin = "250px", children }: Lazy3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [env, setEnv] = useState({ webgl: true, reducedMotion: false, coarsePointer: false });

  useEffect(() => {
    setEnv({
      webgl: detectWebGL(),
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      coarsePointer: window.matchMedia("(pointer: coarse)").matches,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {fallback && (
        <div
          aria-hidden={ready}
          className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
        >
          {fallback}
        </div>
      )}
      {mounted && env.webgl && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          {children({
            active,
            reducedMotion: env.reducedMotion,
            coarsePointer: env.coarsePointer,
            onReady: () => setReady(true),
          })}
        </div>
      )}
    </div>
  );
}
