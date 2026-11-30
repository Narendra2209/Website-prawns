/**
 * ─────────────────────────────────────────────────────────────
 *  GALLERY — add your own photos to /public/images/ and list them here.
 *  span: "normal" | "wide" | "tall" | "big" controls the tile size.
 *
 *  The starter photos are free-licence stock images from Pexels and
 *  Unsplash, used as placeholders. Replace them with photos of your own
 *  farm, ponds, feed and team.
 * ─────────────────────────────────────────────────────────────
 */

export const galleryCategories = [
  { id: "farms", name: "Prawn Farms" },
  { id: "ponds", name: "Prawn Ponds" },
  { id: "feed", name: "Prawn Feed" },
  { id: "activities", name: "Farming Activities" },
  { id: "harvesting", name: "Prawn Harvesting" },
] as const;

export type GalleryCategoryId = (typeof galleryCategories)[number]["id"];

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategoryId;
  span?: "normal" | "wide" | "tall" | "big";
}

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/hero-ponds-aerial.jpg",
    alt: "Aerial view of a coastal prawn farm with rows of rectangular ponds, canals and the sea behind",
    caption: "Prawn farm from the air",
    category: "farms",
    span: "big",
  },
  {
    src: "/images/pond-aerators.jpg",
    alt: "Paddlewheel aerators splashing water in a green prawn pond",
    caption: "Paddlewheel aerators at work",
    category: "ponds",
    span: "wide",
  },
  {
    src: "/images/prawns-closeup.jpg",
    alt: "Fresh white-leg prawns held in the palm of a hand",
    caption: "Freshly harvested prawns",
    category: "harvesting",
  },
  {
    src: "/images/feed-pellets.jpg",
    alt: "Hand scooping brown sinking feed pellets from a bin",
    caption: "Feed pellets",
    category: "feed",
  },
  {
    src: "/images/ponds-netting.jpg",
    alt: "Aquaculture ponds separated by green netting with hills in the background",
    caption: "Ponds and bird netting",
    category: "farms",
    span: "tall",
  },
  {
    src: "/images/feeding.jpg",
    alt: "Farmer on a pond bank throwing feed across the water",
    caption: "Feeding from the pond bank",
    category: "activities",
    span: "wide",
  },
  {
    src: "/images/ponds-topdown-aerators.jpg",
    alt: "Top-down drone view of lined prawn ponds with aerators creating white trails",
    caption: "Lined ponds from above",
    category: "ponds",
  },
  {
    src: "/images/prawns-basket.jpg",
    alt: "Fresh tiger prawns in a woven bamboo basket",
    caption: "Prawns in a harvest basket",
    category: "harvesting",
    span: "tall",
  },
  {
    src: "/images/ponds-aerial-2.jpg",
    alt: "Angled aerial view of a pond complex beside a palm plantation and the coast",
    caption: "Pond complex by the coast",
    category: "farms",
    span: "wide",
  },
  {
    src: "/images/water-testing.jpg",
    alt: "Technician placing a water sample on a refractometer to check salinity",
    caption: "Checking water salinity",
    category: "activities",
  },
  {
    src: "/images/pond-infrastructure.jpg",
    alt: "Top-down view of pond embankments, a supply canal and walkways",
    caption: "Embankments and supply canal",
    category: "ponds",
  },
  {
    src: "/images/feed-store.jpg",
    alt: "Worker carrying a sack in a storage warehouse stacked with sacks",
    caption: "Feed storage",
    category: "feed",
    span: "tall",
  },
  {
    src: "/images/pond-sunset.jpg",
    alt: "Sunset over a prawn pond with paddlewheel aerators running",
    caption: "Evening aeration",
    category: "ponds",
    span: "wide",
  },
  {
    src: "/images/prawns-handheld.jpg",
    alt: "Hand holding freshly caught prawns beside a pond",
    caption: "Prawns at harvest",
    category: "harvesting",
  },
  {
    src: "/images/ponds-aerial-3.jpg",
    alt: "Top-down view of rectangular ponds with coconut palms along the embankments",
    caption: "Palm-lined pond embankments",
    category: "farms",
  },
  {
    src: "/images/pond-aerator-line.jpg",
    alt: "A long line of paddlewheel aerators across a lined pond with palms behind",
    caption: "Aerator line across a lined pond",
    category: "ponds",
  },
  {
    src: "/images/farm-operations.jpg",
    alt: "Farmer holding a cast net beside a pond",
    caption: "Cast-net sampling by the pond",
    category: "activities",
  },
  {
    src: "/images/prawns-crate.jpg",
    alt: "Basket full of freshly caught shrimp",
    caption: "Freshly caught prawns",
    category: "harvesting",
    span: "tall",
  },
  {
    src: "/images/feed-pellets-2.jpg",
    alt: "Steel bowl of small brown feed pellets held over a feed bin",
    caption: "Measuring a feed ration",
    category: "feed",
    span: "wide",
  },
  {
    src: "/images/pond-preparation.jpg",
    alt: "Aerial view of ponds, some drained for preparation, with embankment roads and canals",
    caption: "Ponds drained for preparation",
    category: "ponds",
  },
  {
    src: "/images/water-probe.jpg",
    alt: "Person dipping a handheld test meter into water",
    caption: "Testing water with a meter",
    category: "activities",
    span: "tall",
  },
  {
    src: "/images/prawns-ice.jpg",
    alt: "Raw prawns on crushed ice",
    caption: "Prawns kept on ice",
    category: "harvesting",
    span: "tall",
  },
  {
    src: "/images/ponds-grid.jpg",
    alt: "Top-down view of a grid of lined ponds with aerator trails",
    caption: "Grid of grow-out ponds",
    category: "ponds",
  },
  {
    src: "/images/pond-landscape.jpg",
    alt: "Golden sky over a large pond farm stretching to the horizon",
    caption: "Pond farm at sunset",
    category: "farms",
    span: "wide",
  },
  {
    src: "/images/prawn-single.jpg",
    alt: "A single live white prawn held between fingers",
    caption: "Checking prawn condition",
    category: "harvesting",
  },
  {
    src: "/images/pond-evening.jpg",
    alt: "Pink sunset reflected in a pond with a net fence along the embankment",
    caption: "Pond at dusk",
    category: "ponds",
    span: "tall",
  },
];
