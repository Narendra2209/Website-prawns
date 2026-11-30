import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Headset,
  Images,
  ShieldCheck,
  Shrimp,
  Sprout,
  Target,
  Truck,
  WavesHorizontal,
  Wheat,
  HeartHandshake,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { farmFacilities } from "@/data/farms";
import { getCategory, products } from "@/data/products";
import { galleryItems } from "@/data/gallery";
import { HomeHero } from "@/components/sections/HomeHero";
import { PrawnStages } from "@/components/sections/PrawnStages";
import { FeedShowcase } from "@/components/sections/FeedShowcase";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/products/ProductCard";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const involvement = [
  {
    icon: WavesHorizontal,
    title: "Prawn farming & pond operations",
    text: "We run our own prawn ponds day to day — preparation, stocking, feeding, water care and harvest.",
  },
  {
    icon: Wheat,
    title: "Prawn feed supply",
    text: "Starter, grower, finisher and specialised prawn feed, supplied in practical pack sizes.",
  },
  {
    icon: Sprout,
    title: "Aquaculture solutions",
    text: "Practical help with pond preparation, water quality and feeding management.",
  },
  {
    icon: HeartHandshake,
    title: "Supporting farmers",
    text: "Straightforward advice so farmers choose the right feed for each stage of the crop.",
  },
];

const whyUs = [
  {
    icon: Wheat,
    title: "Quality Prawn Feed",
    text: "Feeds sized for each growth stage, from fine starter crumble to large finisher pellets.",
  },
  {
    icon: Truck,
    title: "Reliable Product Supply",
    text: "Plan your feed for the whole crop with dependable supply and bulk order options.",
  },
  {
    icon: Shrimp,
    title: "Professional Farming Practices",
    text: "We farm prawns ourselves, so our advice comes from real work on the pond.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    text: "Quick answers on WhatsApp and phone about products, prices and feeding.",
  },
  {
    icon: Target,
    title: "Focus on Quality & Consistency",
    text: "The same care in every bag and every pond, crop after crop.",
  },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <HomeHero />

      {/* Keyword marquee */}
      <div className="overflow-hidden border-b border-navy-900/5 bg-white py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-lg font-semibold text-navy-900/30">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            [...siteConfig.keywords, "Aquaculture Solutions", "Pond Management"].map((w) => (
              <span key={`${k}-${w}`} className="flex items-center gap-10">
                {w} <span className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
              </span>
            )),
          )}
        </div>
      </div>

      {/* About our business */}
      <section id="about" className="bg-water py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-40px_rgba(7,26,44,0.55)] sm:aspect-[5/5]">
              <Image
                src="/images/ponds-aerial-3.jpg"
                alt="Rectangular prawn ponds with palm-lined embankments seen from above"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-2 w-[46%] overflow-hidden rounded-[26px] border-[6px] border-white shadow-[0_30px_60px_-30px_rgba(7,26,44,0.6)] sm:-right-8">
              <div className="relative aspect-square">
                <Image src="/images/prawns-closeup.jpg" alt="Fresh prawns in a hand" fill sizes="25vw" className="object-cover" />
              </div>
            </div>
            <div className="absolute -left-3 top-8 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_40px_-20px_rgba(7,26,44,0.45)] sm:-left-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-ink">From pond</p>
              <p className="font-display text-lg font-bold text-navy-900">to feed bag</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="About our business"
              title={
                <>
                  Prawn farmers ourselves — <span className="text-ocean-600">feed suppliers</span> for farmers like you.
                </>
              }
              description={`${siteConfig.name} combines hands-on prawn farming with the supply of quality prawn feed. Because we run ponds every day, the feed we supply and the advice we give come from real pond experience.`}
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {involvement.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 80} className="rounded-3xl border border-navy-900/[0.06] bg-white p-5 shadow-[0_15px_35px_-30px_rgba(7,26,44,0.5)]">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-linear-to-br from-aqua-50 to-fresh-50 text-ocean-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-ink">{text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <ButtonLink href="/about" variant="outline">
                More about us <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our prawn farms */}
      <section className="py-20 sm:py-28" aria-labelledby="farms-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our prawn farms"
              title={<span id="farms-title">Ponds built and run for healthy prawns</span>}
              description="A look at our ponds, the infrastructure around them, how we manage water, and the daily work that goes into every crop."
            />
            <Reveal>
              <ButtonLink href="/prawn-farms" variant="navy">
                Visit our farms <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            {farmFacilities.map((f, i) => (
              <Reveal key={f.id} delay={i * 80} className={i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <Link
                  href={`/prawn-farms#${f.id}`}
                  className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-[28px] p-6 text-white"
                >
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="-z-10 object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
                  />
                  <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                  <h3 className="text-2xl font-bold">{f.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/75">{f.description}</p>
                  <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition-colors group-hover:bg-white group-hover:text-navy-900">
                    Explore More <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={320}>
              <Link
                href="/gallery"
                className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ocean-600 via-ocean-500 to-aqua-500 p-6 text-white"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
                  <Images className="h-6 w-6" />
                </span>
                <div className="grid grid-cols-3 gap-2 py-4">
                  {["/images/pond-aerators.jpg", "/images/ponds-topdown-aerators.jpg", "/images/pond-sunset.jpg"].map((src) => (
                    <div key={src} className="relative aspect-square overflow-hidden rounded-xl">
                      <Image src={src} alt="" fill sizes="120px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Pond Gallery</h3>
                  <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900">
                    Explore More <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive 3D prawn */}
      <section className="bg-deep relative overflow-hidden py-20 text-white sm:py-28" aria-labelledby="growth-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Feed for every stage"
            tone="light"
            align="center"
            title={<span id="growth-title">The right feed at each stage of growth</span>}
            description="Explore our interactive 3D prawn. Choose a growth stage to see how it grows and which feed fits that stage."
          />
          <div className="mt-12">
            <PrawnStages />
          </div>
        </div>
      </section>

      {/* Feed products */}
      <section className="bg-water py-20 sm:py-28" aria-labelledby="products-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our prawn feed products"
              title={<span id="products-title">Quality prawn feed, from starter to finisher</span>}
              description="Browse a few of our feeds below, or see the full catalogue. Tap Enquire on any product to ask for the price on WhatsApp."
            />
            <Reveal>
              <ButtonLink href="/prawn-feed" variant="navy">
                View all products <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-[32px] border border-navy-900/[0.06] bg-linear-to-b from-white via-aqua-50 to-white p-5 shadow-[0_30px_60px_-40px_rgba(7,26,44,0.5)]">
                  <p className="px-2 font-display text-lg font-bold text-navy-900">Our feed range in 3D</p>
                  <p className="px-2 text-sm text-slate-ink">Pick a category to preview its pack.</p>
                  <FeedShowcase className="h-[380px] sm:h-[460px]" />
                </div>
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <ProductCard product={p} category={getCategory(p.category)} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 sm:py-28" aria-labelledby="why-title">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="md:col-span-2 lg:col-span-1 lg:pr-6">
            <SectionHeading
              eyebrow="Why choose us"
              title={<span id="why-title">A partner you can rely on, crop after crop</span>}
              description="What farmers can expect when they work with us."
            />
            <Reveal className="mt-8 hidden lg:block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                <Image src="/images/pond-aerator-line.jpg" alt="Paddlewheel aerators across a lined prawn pond" fill sizes="33vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
          {whyUs.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 70}
              className="group relative overflow-hidden rounded-[28px] border border-navy-900/[0.07] bg-white p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-transparent hover:shadow-[0_30px_60px_-35px_rgba(7,26,44,0.5)]"
            >
              <span className="absolute -right-6 -top-6 font-display text-[7rem] font-extrabold leading-none text-navy-900/[0.04]">
                0{i + 1}
              </span>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-ocean-600 to-aqua-500 text-white shadow-[0_12px_24px_-12px_rgba(17,115,180,0.8)] transition-transform duration-500 group-hover:rotate-[-8deg]">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-navy-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-ink">{text}</p>
              <ShieldCheck className="absolute bottom-6 right-6 h-5 w-5 text-fresh-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-mist py-20 sm:py-28" aria-labelledby="gallery-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Gallery"
              title={<span id="gallery-title">Ponds, prawns, feed and harvest</span>}
              description="Tap any photo to view it larger."
            />
            <Reveal>
              <ButtonLink href="/gallery" variant="navy">
                Open full gallery <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-12">
            <GalleryGrid items={galleryItems.slice(0, 8)} showFilters={false} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
