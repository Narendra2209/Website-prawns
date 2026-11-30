"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { Lazy3D } from "./Lazy3D";

const FarmScene = dynamic(() => import("./FarmScene"), { ssr: false });
const PrawnScene = dynamic(() => import("./PrawnScene"), { ssr: false });
const FeedScene = dynamic(() => import("./FeedScene"), { ssr: false });
const PondCutawayScene = dynamic(() => import("./PondCutawayScene"), { ssr: false });

export type { BagVariant } from "./FeedScene";
export type { Hotspot } from "./PondCutawayScene";

export function Farm3D({
  fallback,
  className,
  shift,
  cameraPosition,
}: {
  fallback?: ReactNode;
  className?: string;
  shift?: number;
  cameraPosition?: [number, number, number];
}) {
  return (
    <Lazy3D fallback={fallback} className={className} rootMargin="0px">
      {(args) => <FarmScene {...args} shift={shift} cameraPosition={cameraPosition} />}
    </Lazy3D>
  );
}

export function Prawn3D({ size, className, fallback }: { size?: number; className?: string; fallback?: ReactNode }) {
  return (
    <Lazy3D className={className} fallback={fallback}>
      {(args) => <PrawnScene {...args} size={size} />}
    </Lazy3D>
  );
}

export function Feed3D({
  variant,
  className,
  fallback,
  shadowColor,
}: {
  variant: import("./FeedScene").BagVariant;
  className?: string;
  fallback?: ReactNode;
  shadowColor?: string;
}) {
  return (
    <Lazy3D className={className} fallback={fallback}>
      {(args) => <FeedScene {...args} variant={variant} shadowColor={shadowColor} />}
    </Lazy3D>
  );
}

export function PondCutaway3D({
  hotspots,
  onSelect,
  className,
  fallback,
}: {
  hotspots: import("./PondCutawayScene").Hotspot[];
  onSelect: (id: string) => void;
  className?: string;
  fallback?: ReactNode;
}) {
  return (
    <Lazy3D className={className} fallback={fallback}>
      {(args) => <PondCutawayScene {...args} hotspots={hotspots} onSelect={onSelect} />}
    </Lazy3D>
  );
}
