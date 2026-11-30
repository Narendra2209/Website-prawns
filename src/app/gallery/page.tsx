import { siteConfig } from "@/config/site";
import { galleryItems } from "@/data/gallery";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata = pageMetadata({
  title: "Gallery – Prawn Farms, Ponds, Feed & Harvest Photos",
  description: `Photo gallery from ${siteConfig.name}: prawn farms, prawn ponds, prawn feed, farming activities and prawn harvesting.`,
  path: "/gallery",
  image: "/images/pond-sunset.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        breadcrumb="Gallery"
        title={
          <>
            Life on the <span className="text-gradient">prawn farm</span>
          </>
        }
        description="Photos of prawn farms and ponds, feed, everyday farming work and harvest. Choose a category, then tap any photo to view and zoom."
        image="/images/pond-sunset.jpg"
        imageAlt="Sunset over a prawn pond with aerators running"
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <h2 className="sr-only">Photo gallery</h2>
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
