import Image from "next/image";
import { ArrowRight, Rotate3d } from "lucide-react";
import { siteConfig, whatsappMessages } from "@/config/site";
import { farmFacilities, farmingProcess, ponds } from "@/data/farms";
import { galleryItems } from "@/data/gallery";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { PondCard } from "@/components/farms/PondCard";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Farm3D } from "@/components/three/Scenes";

export const metadata = pageMetadata({
  title: "Our Prawn Farms – Prawn Farming Ponds & Facilities",
  description: `Explore ${siteConfig.name}'s prawn farming ponds: pond infrastructure, water management, aeration, farm operations and our prawn farming process.`,
  path: "/prawn-farms",
  image: "/images/ponds-topdown-aerators.jpg",
});

const facilityPoints: Record<string, string[]> = {
  ponds: ["Grow-out and nursery ponds", "Paddlewheel aeration in every pond", "Feed trays for checking consumption"],
  infrastructure: ["Firm, well-kept embankments", "Inlet and outlet channels", "Access paths for feeding and harvest"],
  "water-management": ["Aerators run to a schedule", "Water exchange when needed", "Routine water testing"],
  operations: ["Daily feeding routines", "Regular growth sampling", "Planned, careful harvests"],
};

export default function PrawnFarmsPage() {
  const farmGallery = galleryItems.filter((g) => g.category === "farms" || g.category === "ponds" || g.category === "activities");

  return (
    <>
      <PageHero
        eyebrow="Our prawn farms"
        breadcrumb="Our Prawn Farms"
        title={
          <>
            Where our prawns <span className="text-gradient">grow</span>
          </>
        }
        description="Take a look around our prawn farming ponds — the ponds themselves, the infrastructure that supports them, how we manage water, and the work that goes into every crop."
        image="/images/ponds-topdown-aerators.jpg"
        imageAlt="Top-down view of lined prawn ponds with aerators"
      >
        <ButtonLink href="#ponds-list" size="lg">
          View our ponds <ArrowRight className="h-5 w-5" />
        </ButtonLink>
        <WhatsAppButton message={whatsappMessages.farm} label="Ask about our farm" size="lg" variant="outline-light" />
      </PageHero>

      {/* 3D farm tour */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="3D farm model"
            align="center"
            title="Explore a prawn farm in 3D"
            description="Drag to look around grow-out ponds, paddlewheel aerators, the supply canal and the feed store. This is an illustrative model of a typical farm layout."
          />
          <Reveal className="relative mt-12 overflow-hidden rounded-[36px] border border-navy-900/5 shadow-[0_40px_80px_-50px_rgba(7,26,44,0.6)]">
            <Farm3D
              className="h-[380px] sm:h-[520px] lg:h-[600px]"
              shift={0}
              cameraPosition={[24, 26, 36]}
              fallback={<Image src="/images/hero-ponds-aerial.jpg" alt="Aerial view of prawn ponds" fill sizes="100vw" className="object-cover" />}
            />
            <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 rounded-full bg-navy-950/60 px-4 py-2 text-sm font-semibold text-white backdrop-blur [@media(pointer:fine)]:flex">
              <Rotate3d className="h-4 w-4 text-aqua-400" /> Drag to rotate
            </div>
          </Reveal>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-water py-20 sm:py-28">
        <div className="container-x space-y-20 sm:space-y-28">
          {farmFacilities.map((f, i) => (
            <div key={f.id} id={f.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-45px_rgba(7,26,44,0.6)]">
                  <Image src={f.image} alt={f.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <span className="absolute -top-5 left-6 rounded-full bg-navy-900 px-4 py-2 font-display text-sm font-bold text-white">
                  0{i + 1}
                </span>
              </Reveal>
              <div>
                <SectionHeading eyebrow={`Farm · 0${i + 1}`} title={f.title} description={f.description} />
                <Reveal as="ul" className="mt-7 space-y-3">
                  {(facilityPoints[f.id] ?? []).map((p) => (
                    <li key={p} className="flex items-center gap-3 font-medium text-navy-900">
                      <span className="h-2 w-2 rounded-full bg-linear-to-r from-aqua-500 to-fresh-500" />
                      {p}
                    </li>
                  ))}
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pond cards */}
      <section id="ponds-list" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our ponds"
            title="Pond by pond"
            description="Details for each of our ponds. Hover a card to see a second view."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ponds.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 100}>
                <PondCard pond={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-deep py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Prawn farming process"
            tone="light"
            align="center"
            title="From a prepared pond to a planned harvest"
            description="The main steps of every crop on our farm."
          />
          <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {farmingProcess.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="relative rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
                <span className="font-display text-5xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_rgba(76,201,218,0.7)]">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{s.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Farm gallery */}
      <section id="gallery" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Farm gallery" align="center" title="Around the farm" description="Tap any photo to view it larger." />
          <div className="mt-10">
            <GalleryGrid items={farmGallery} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
