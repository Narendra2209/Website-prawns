/**
 * Growth stages shown next to the interactive 3D prawn.
 * `feedCategory` links each stage to a product category in products.ts.
 */
export const growthStages = [
  {
    id: "post-larvae",
    name: "Post-larvae",
    size: 0.42,
    feedCategory: "starter",
    description: "Newly stocked into the pond. Fine crumble feed, given little and often.",
  },
  {
    id: "juvenile",
    name: "Juvenile",
    size: 0.6,
    feedCategory: "starter",
    description: "Fast early growth. Feed moves from crumble to small micro pellets.",
  },
  {
    id: "grow-out",
    name: "Grow-out",
    size: 0.8,
    feedCategory: "grower",
    description: "The main growth period. Sinking grower pellets, checked on feed trays.",
  },
  {
    id: "pre-harvest",
    name: "Pre-harvest",
    size: 1,
    feedCategory: "finisher",
    description: "The final weeks before harvest. Larger finisher pellets.",
  },
];
