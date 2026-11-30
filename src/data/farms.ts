/**
 * ─────────────────────────────────────────────────────────────
 *  PRAWN FARMS & PONDS — edit pond cards and farm sections here.
 *  Values below are EXAMPLES: replace pond names, sizes and
 *  descriptions with your real farm details.
 * ─────────────────────────────────────────────────────────────
 */

export interface Pond {
  id: string;
  name: string;
  images: string[];
  description: string;
  details: { label: string; value: string }[];
  status?: string;
}

export const ponds: Pond[] = [
  {
    id: "pond-01",
    name: "Pond 01",
    images: ["/images/ponds-aerial-2.jpg", "/images/pond-aerators.jpg"],
    description:
      "A grow-out pond prepared and managed through a full culture cycle, with paddlewheel aeration and routine water checks.",
    details: [
      { label: "Pond type", value: "Earthen grow-out pond" },
      { label: "Approx. area", value: "1 acre" },
      { label: "Aeration", value: "Paddlewheel aerators" },
      { label: "Water checks", value: "Daily" },
    ],
    status: "In culture",
  },
  {
    id: "pond-02",
    name: "Pond 02",
    images: ["/images/pond-aerators-2.jpg", "/images/ponds-topdown-aerators.jpg"],
    description:
      "A grow-out pond with feed trays used to check how much feed is being eaten before each round of feeding.",
    details: [
      { label: "Pond type", value: "Earthen grow-out pond" },
      { label: "Approx. area", value: "1 acre" },
      { label: "Aeration", value: "Paddlewheel aerators" },
      { label: "Feeding", value: "Tray-monitored" },
    ],
    status: "In culture",
  },
  {
    id: "pond-03",
    name: "Pond 03",
    images: ["/images/pond-preparation.jpg", "/images/pond-infrastructure.jpg"],
    description:
      "A pond being dried, cleaned and prepared between cycles before it is refilled and stocked again.",
    details: [
      { label: "Pond type", value: "Earthen grow-out pond" },
      { label: "Approx. area", value: "1 acre" },
      { label: "Current stage", value: "Preparation" },
      { label: "Next step", value: "Filling & conditioning" },
    ],
    status: "Preparation",
  },
  {
    id: "nursery-01",
    name: "Nursery Pond",
    images: ["/images/pond-aerator-line.jpg", "/images/pond-sunset.jpg"],
    description:
      "A smaller pond used to raise post-larvae for a short period before they are moved to the main grow-out ponds.",
    details: [
      { label: "Pond type", value: "Nursery pond" },
      { label: "Approx. area", value: "0.25 acre" },
      { label: "Use", value: "Post-larvae nursery" },
      { label: "Aeration", value: "Paddlewheel aerators" },
    ],
    status: "Nursery",
  },
];

/** Farm facility sections (used on the home page and the farms page). Anchor ids link the two. */
export const farmFacilities = [
  {
    id: "ponds",
    title: "Prawn Ponds",
    image: "/images/ponds-grid.jpg",
    description:
      "Rectangular grow-out ponds laid out for easy access, feeding and harvesting, each managed through every stage of the culture cycle.",
  },
  {
    id: "infrastructure",
    title: "Pond Infrastructure",
    image: "/images/pond-infrastructure.jpg",
    description:
      "Firm embankments, inlet and outlet channels, and access paths that keep day-to-day pond work safe and practical.",
  },
  {
    id: "water-management",
    title: "Water Management",
    image: "/images/pond-aerators.jpg",
    description:
      "Aeration, water exchange and routine testing of the water, so the ponds stay in a healthy range for prawns.",
  },
  {
    id: "operations",
    title: "Farming Operations",
    image: "/images/feeding.jpg",
    description:
      "Stocking, feeding, growth sampling and harvesting carried out by a hands-on farm team following a set routine.",
  },
];

/** The prawn farming process shown as a timeline on the farms page. */
export const farmingProcess = [
  {
    title: "Pond Preparation",
    description: "Drying, cleaning and conditioning the pond bottom, then filling and preparing the water.",
  },
  {
    title: "Stocking",
    description: "Healthy post-larvae are acclimatised to pond water and stocked at a planned density.",
  },
  {
    title: "Feeding",
    description: "Scheduled feeding with the right feed size for each stage, checked using feed trays.",
  },
  {
    title: "Water Quality",
    description: "Aeration and regular checks of the water, with corrections made as needed.",
  },
  {
    title: "Growth Monitoring",
    description: "Regular sampling to follow prawn size and health, and to adjust feeding.",
  },
  {
    title: "Harvesting",
    description: "Planned harvest with careful handling to keep the prawns in good condition.",
  },
];
