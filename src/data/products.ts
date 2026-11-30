/**
 * ─────────────────────────────────────────────────────────────
 *  PRAWN FEED PRODUCTS — edit, add or remove products here.
 *  The entries below are EXAMPLES. Replace names, sizes and
 *  descriptions with your real product information.
 *
 *  image: optional. Put a product photo in /public/images/products/
 *  and set e.g. image: "/images/products/starter-1.jpg".
 *  Without an image, a 3D-style pack illustration is shown using
 *  the category colour.
 * ─────────────────────────────────────────────────────────────
 */

export interface ProductCategory {
  id: string;
  name: string;
  short: string;
  description: string;
  /** Pack / accent colour for this category */
  color: string;
}

export interface Product {
  id: string;
  name: string;
  category: string; // must match a ProductCategory id
  feedType: string;
  pelletSize: string;
  packaging: string[];
  stage: string;
  description: string;
  highlights: string[];
  image?: string;
  featured?: boolean;
}

export const productCategories: ProductCategory[] = [
  {
    id: "starter",
    name: "Starter Feed",
    short: "Starter",
    description: "Fine crumbles for post-larvae and early juvenile stages.",
    color: "#1BA6BF",
  },
  {
    id: "grower",
    name: "Grower Feed",
    short: "Grower",
    description: "Pellets for steady growth through the main culture period.",
    color: "#34A46A",
  },
  {
    id: "finisher",
    name: "Finisher Feed",
    short: "Finisher",
    description: "Larger pellets for the final weeks before harvest.",
    color: "#0E5A92",
  },
  {
    id: "specialised",
    name: "Specialised Prawn Feed",
    short: "Specialised",
    description: "Feeds for nursery, broodstock and specific farm requirements.",
    color: "#D9694F",
  },
];

export const products: Product[] = [
  {
    id: "starter-crumble-01",
    name: "Starter Crumble 01",
    category: "starter",
    feedType: "Crumble",
    pelletSize: "0.3 – 0.5 mm",
    packaging: ["10 kg", "25 kg"],
    stage: "Post-larvae (PL) stocking",
    description:
      "A fine starter crumble for the first days after stocking, sized for small post-larvae to find and consume easily.",
    highlights: ["Fine, uniform crumble", "For early post-larvae", "Easy to broadcast"],
    featured: true,
  },
  {
    id: "starter-crumble-02",
    name: "Starter Crumble 02",
    category: "starter",
    feedType: "Crumble",
    pelletSize: "0.5 – 0.9 mm",
    packaging: ["10 kg", "25 kg"],
    stage: "Early juvenile",
    description:
      "A step-up crumble that bridges the change from post-larvae feed to the first grower pellets.",
    highlights: ["Transition crumble", "For early juveniles", "Consistent particle size"],
  },
  {
    id: "starter-pellet-03",
    name: "Starter Pellet 03",
    category: "starter",
    feedType: "Micro pellet",
    pelletSize: "1.0 mm",
    packaging: ["25 kg"],
    stage: "Juvenile",
    description:
      "A small micro pellet for juveniles moving into the pond's main growth phase.",
    highlights: ["Micro pellet", "For juveniles", "Low dust"],
  },
  {
    id: "grower-pellet-14",
    name: "Grower Pellet 1.4",
    category: "grower",
    feedType: "Sinking pellet",
    pelletSize: "1.4 mm",
    packaging: ["25 kg"],
    stage: "Grow-out (early)",
    description:
      "A sinking grower pellet for the early grow-out period, when feeding is checked on feed trays.",
    highlights: ["Sinking pellet", "Early grow-out", "Suited to tray monitoring"],
    featured: true,
  },
  {
    id: "grower-pellet-18",
    name: "Grower Pellet 1.8",
    category: "grower",
    feedType: "Sinking pellet",
    pelletSize: "1.8 mm",
    packaging: ["25 kg", "Bulk orders"],
    stage: "Grow-out (mid)",
    description:
      "A mid-stage grower pellet for prawns in the main body of the culture cycle.",
    highlights: ["Sinking pellet", "Mid grow-out", "Available for bulk orders"],
  },
  {
    id: "finisher-pellet-22",
    name: "Finisher Pellet 2.2",
    category: "finisher",
    feedType: "Sinking pellet",
    pelletSize: "2.2 mm",
    packaging: ["25 kg", "Bulk orders"],
    stage: "Pre-harvest",
    description:
      "A larger finisher pellet for prawns in the final weeks of the cycle, leading up to harvest.",
    highlights: ["Larger pellet", "Pre-harvest stage", "Available for bulk orders"],
    featured: true,
  },
  {
    id: "finisher-pellet-25",
    name: "Finisher Pellet 2.5",
    category: "finisher",
    feedType: "Sinking pellet",
    pelletSize: "2.5 mm",
    packaging: ["25 kg", "Bulk orders"],
    stage: "Final grow-out",
    description:
      "A large finisher pellet for bigger prawns during the final grow-out phase.",
    highlights: ["Large pellet", "For bigger prawns", "Bulk supply"],
  },
  {
    id: "nursery-feed",
    name: "Nursery Feed",
    category: "specialised",
    feedType: "Micro crumble",
    pelletSize: "0.2 – 0.3 mm",
    packaging: ["5 kg", "10 kg"],
    stage: "Nursery / hatchery",
    description:
      "A very fine feed for nursery tanks and ponds, used before post-larvae are moved to grow-out ponds.",
    highlights: ["Very fine particles", "Nursery systems", "Small packs"],
    featured: true,
  },
  {
    id: "broodstock-feed",
    name: "Broodstock Feed",
    category: "specialised",
    feedType: "Pellet",
    pelletSize: "3.0 mm",
    packaging: ["10 kg", "25 kg"],
    stage: "Broodstock",
    description:
      "A specialised pellet for maintaining broodstock. Contact us to discuss your hatchery's requirements.",
    highlights: ["Larger pellet", "For broodstock", "Made to discuss"],
  },
];

export function getCategory(id: string): ProductCategory | undefined {
  return productCategories.find((c) => c.id === id);
}
