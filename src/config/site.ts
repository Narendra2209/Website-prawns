/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit this file to update company details.
 *  Everything (header, footer, contact page, WhatsApp links, SEO,
 *  structured data) reads from here.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** Company / brand name shown in the logo, titles and footer */
  name: "BlueHarvest Aqua",
  /** Short line under the logo name */
  tagline: "Prawn Farming & Prawn Feed",
  /** Used for SEO descriptions and the footer */
  description:
    "Prawn farming ponds and quality prawn feed supply. We operate managed prawn ponds and supply starter, grower, finisher and specialised prawn feed to farmers.",

  /** Your live website address (no trailing slash). Used for sitemap, canonical URLs and Open Graph. */
  url: "https://www.example.com",

  /**
   * WhatsApp business number in international format, digits only.
   * Country code first, no "+", spaces or dashes. Example for India: "919876543210"
   */
  whatsappNumber: "910000000000",

  /** Phone number as displayed, and the dial-able version */
  phoneDisplay: "+91 00000 00000",
  phoneHref: "+910000000000",

  email: "info@example.com",

  address: {
    line1: "Farm Office, Your Village / Town",
    line2: "District, State",
    postalCode: "000000",
    country: "India",
    /** Two-letter country code for structured data */
    countryCode: "IN",
    region: "State",
    locality: "Your Town",
  },

  /** Text used to place the Google Map on the contact page (an address or "lat,lng") */
  mapQuery: "Andhra Pradesh, India",

  businessHours: "Mon – Sat, 9:00 AM – 6:00 PM",

  /**
   * Social links. Replace with your own page URLs.
   * Remove a line (or set it to "") to hide that icon.
   */
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    linkedin: "https://www.linkedin.com/",
  } as Record<string, string>,

  /** Default image for link previews (WhatsApp, Facebook, etc.) */
  ogImage: "/images/hero-ponds-aerial.jpg",

  keywords: [
    "Prawn Farming",
    "Prawn Feed Suppliers",
    "Shrimp Feed",
    "Aquaculture Products",
    "Prawn Farming Ponds",
    "Quality Prawn Feed",
  ],
};

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/prawn-farms", label: "Our Prawn Farms" },
  { href: "/prawn-feed", label: "Prawn Feed" },
  { href: "/farming-solutions", label: "Farming Solutions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Pre-filled WhatsApp messages. [Product Name] style tokens are filled in automatically. */
export const whatsappMessages = {
  general:
    "Hello, I visited your website and would like to know more about your prawn farming and prawn feed products.",
  product: (productName: string) =>
    `Hello, I visited your website and would like to know more about ${productName}. Please share the price, available sizes and product details.`,
  farm:
    "Hello, I visited your website and would like to know more about your prawn farms and farming operations.",
  solution: (solution: string) =>
    `Hello, I visited your website and would like to discuss ${solution} for my prawn farm.`,
  bulk: "Hello, I would like to discuss a bulk order of prawn feed. Please share pricing and availability.",
};
