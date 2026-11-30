import { Suspense } from "react";
import Link from "next/link";
import { ArrowDown, Truck, Scale, MessageCircleQuestionMark } from "lucide-react";
import { siteConfig, whatsappMessages } from "@/config/site";
import { productCategories, products } from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { FeedShowcase } from "@/components/sections/FeedShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { ProductCatalog } from "@/components/products/ProductCatalog";

export const metadata = pageMetadata({
  title: "Prawn Feed Products – Shrimp Feed Suppliers",
  description: `Quality prawn feed and shrimp feed from ${siteConfig.name}: starter, grower, finisher and specialised prawn feed. Filter by category, compare pellet sizes and enquire on WhatsApp.`,
  path: "/prawn-feed",
  image: "/images/feed-pellets.jpg",
  keywords: ["Starter Feed", "Grower Feed", "Finisher Feed", "Prawn Feed Price"],
});

export default function PrawnFeedPage() {
  const productListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} prawn feed products`,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.description,
        category: productCategories.find((c) => c.id === p.category)?.name,
        brand: { "@type": "Brand", name: siteConfig.name },
      },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Prawn feed products"
        breadcrumb="Prawn Feed Products"
        title={
          <>
            Quality prawn feed for <span className="text-gradient">every stage</span>
          </>
        }
        description="Starter, grower, finisher and specialised prawn feed. Compare pellet sizes and pack sizes, then enquire about any product on WhatsApp."
        image="/images/feed-pellets.jpg"
        imageAlt="Prawn feed pellets"
        aside={
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
            <FeedShowcase tone="dark" className="h-[340px] sm:h-[400px]" />
          </div>
        }
      >
        <ButtonLink href="#catalogue" size="lg">
          Browse products <ArrowDown className="h-5 w-5" />
        </ButtonLink>
        <WhatsAppButton message={whatsappMessages.bulk} label="Bulk order enquiry" size="lg" variant="outline-light" />
      </PageHero>

      {/* Categories overview */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((c, i) => (
            <Reveal key={c.id} delay={i * 70}>
              <Link
                href={`/prawn-feed?category=${c.id}#catalogue`}
                scroll={false}
                className="group relative block h-full overflow-hidden rounded-[26px] border border-navy-900/[0.07] bg-white p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_25px_50px_-30px_rgba(7,26,44,0.5)]"
              >
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: c.color }} />
                <span className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: c.color }}>
                  {products.filter((p) => p.category === c.id).length} products
                </span>
                <h2 className="mt-2 text-xl font-bold text-navy-900">{c.name}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-ink">{c.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="bg-water pb-20 pt-4 sm:pb-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Product catalogue"
            title="Find the right feed"
            description="Filter by category or search by name, pellet size or growth stage."
            className="mb-8 pt-12"
          />
          <Suspense fallback={<div className="h-40" />}>
            <ProductCatalog />
          </Suspense>
        </div>
      </section>

      {/* Ordering info */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {[
            { icon: MessageCircleQuestionMark, title: "Not sure which feed?", text: "Tell us your prawn stage and pond details on WhatsApp and we'll suggest a feed." },
            { icon: Scale, title: "Pack sizes & bulk", text: "Most feeds come in standard bags. Ask us about bulk orders for larger farms." },
            { icon: Truck, title: "Supply & availability", text: "Contact us for current prices, stock and supply to your location." },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="rounded-[28px] bg-mist p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ocean-600 shadow-sm">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-navy-900">{title}</h2>
              <p className="mt-2 leading-relaxed text-slate-ink">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        title="Need a price on prawn feed?"
        description="Send us a message with the product and quantity you need — we'll reply with prices and availability."
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productListJsonLd) }} />
    </>
  );
}
