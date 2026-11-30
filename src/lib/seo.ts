import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}

/** Consistent per-page metadata: title, description, canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path, image, keywords }: PageMetaInput): Metadata {
  const ogImage = image ?? siteConfig.ogImage;
  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...(keywords ?? [])],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      locale: "en_IN",
      images: [{ url: ogImage, width: 1600, height: 900, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage],
    },
  };
}

/** schema.org LocalBusiness structured data for local SEO. */
export function localBusinessJsonLd() {
  const a = siteConfig.address;
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    logo: `${siteConfig.url}/icon.svg`,
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.line1}, ${a.line2}`,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    areaServed: a.country,
    knowsAbout: siteConfig.keywords,
    sameAs,
  };
}
