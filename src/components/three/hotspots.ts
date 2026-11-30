/** 3D positions of the numbered hotspots on the pond cross-section, keyed by solution id (src/data/solutions.ts). */
export const HOTSPOT_POSITIONS: Record<string, [number, number, number]> = {
  "pond-farming": [0, 1.25, -1.2],
  "pond-preparation": [-1.4, -2.3, 3.05],
  "water-quality": [0.9, 0.95, 1.7],
  "feeding-management": [2.45, -0.75, 1.2],
  "growth-management": [-1.6, -0.55, 1.9],
  harvesting: [5.3, 1.75, -1.4],
};
