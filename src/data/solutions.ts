/**
 * ─────────────────────────────────────────────────────────────
 *  FARMING SOLUTIONS — only show what your business provides.
 *  Set `enabled: false` to hide a service from the website.
 * ─────────────────────────────────────────────────────────────
 */

export type SolutionIcon = "waves" | "shovel" | "droplets" | "wheat" | "trending" | "fish";

export interface Solution {
  id: string;
  title: string;
  icon: SolutionIcon;
  summary: string;
  points: string[];
  image: string;
  enabled: boolean;
}

export const solutions: Solution[] = [
  {
    id: "pond-farming",
    title: "Prawn Pond Farming",
    icon: "waves",
    summary:
      "Running prawn ponds through the full culture cycle, from a prepared pond to a planned harvest.",
    points: [
      "Planning of the culture cycle",
      "Stocking with acclimatised post-larvae",
      "Daily pond routines and record keeping",
    ],
    image: "/images/ponds-aerial-3.jpg",
    enabled: true,
  },
  {
    id: "pond-preparation",
    title: "Pond Preparation",
    icon: "shovel",
    summary:
      "Getting the pond bottom and water ready before stocking, which sets up the whole cycle.",
    points: [
      "Drying and cleaning the pond bottom",
      "Checking embankments, inlets and outlets",
      "Filling and conditioning the water",
    ],
    image: "/images/pond-preparation.jpg",
    enabled: true,
  },
  {
    id: "water-quality",
    title: "Water Quality Management",
    icon: "droplets",
    summary:
      "Keeping pond water in a healthy range through aeration, exchange and regular testing.",
    points: [
      "Routine checks of key water parameters",
      "Aerator scheduling, especially at night",
      "Water exchange when needed",
    ],
    image: "/images/water-testing.jpg",
    enabled: true,
  },
  {
    id: "feeding-management",
    title: "Feeding Management",
    icon: "wheat",
    summary:
      "Feeding the right feed size, in the right amount, at the right times — checked with feed trays.",
    points: [
      "Feed selection for each growth stage",
      "Feeding schedules and ration planning",
      "Feed-tray checks to reduce waste",
    ],
    image: "/images/feeding.jpg",
    enabled: true,
  },
  {
    id: "growth-management",
    title: "Prawn Growth Management",
    icon: "trending",
    summary:
      "Following prawn growth and health through regular sampling, and adjusting feed and pond care.",
    points: [
      "Regular growth sampling",
      "Health observation",
      "Adjusting feed rations to growth",
    ],
    image: "/images/prawns-closeup.jpg",
    enabled: true,
  },
  {
    id: "harvesting",
    title: "Harvesting Process",
    icon: "fish",
    summary:
      "Planned harvests with careful handling, so prawns reach buyers in good condition.",
    points: [
      "Harvest planning and timing",
      "Netting and draining",
      "Careful handling after harvest",
    ],
    image: "/images/prawns-handheld.jpg",
    enabled: true,
  },
];

export const activeSolutions = solutions.filter((s) => s.enabled);
