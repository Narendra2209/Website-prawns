import Image from "next/image";
import { ArrowRight, Eye, Target, ShieldCheck, Wheat, Droplets, ClipboardCheck, HeartHandshake } from "lucide-react";
import { siteConfig, whatsappMessages } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { Prawn3D } from "@/components/three/Scenes";

export const metadata = pageMetadata({
  title: "About Us – Prawn Farming & Prawn Feed Business",
  description: `Learn about ${siteConfig.name}: our prawn farming ponds, our prawn feed business, our mission, vision and commitment to quality.`,
  path: "/about",
  image: "/images/ponds-aerial-2.jpg",
});

/*
 * ABOUT PAGE CONTENT — edit the text below to describe your business.
 * Avoid adding history, certifications or awards unless they are true.
 */
const approach = [
  {
    icon: ClipboardCheck,
    title: "Prepare well",
    text: "Every crop starts with a properly dried, cleaned and conditioned pond.",
  },
  {
    icon: Droplets,
    title: "Watch the water",
    text: "Aeration and regular checks keep pond conditions in a healthy range.",
  },
  {
    icon: Wheat,
    title: "Feed with care",
    text: "The right feed size for each stage, checked on feed trays to avoid waste.",
  },
  {
    icon: ShieldCheck,
    title: "Handle carefully",
    text: "Planned harvests and careful handling to keep prawns in good condition.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        breadcrumb="About Us"
        title={
          <>
            Farming prawns. <span className="text-gradient">Supplying feed.</span>
          </>
        }
        description={`${siteConfig.name} is a prawn farming and prawn feed business. We operate our own ponds and supply quality prawn feed to farmers.`}
        image="/images/ponds-aerial-2.jpg"
        imageAlt="Aerial view of prawn ponds beside a palm plantation near the coast"
      />

      {/* Overview */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Company overview"
              title="Two sides of one business: the pond and the feed bag"
              description={`${siteConfig.name} works in prawn aquaculture in two ways. We run prawn ponds through the full culture cycle, and we supply prawn feed to other farmers. Working on our own ponds keeps us close to the everyday challenges farmers face — and shapes the products and advice we offer.`}
            />
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/prawn-farms">
                See our farms <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/prawn-feed" variant="outline">
                Browse feed products
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[28px]">
              <Image src="/images/pond-aerators.jpg" alt="Paddlewheel aerators running in a prawn pond" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[28px]">
              <Image src="/images/feed-pellets.jpg" alt="Prawn feed pellets" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[28px]">
              <Image src="/images/prawns-handheld.jpg" alt="Freshly harvested prawns" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              label: "Our mission",
              text: "To help prawn farmers grow healthy crops by supplying quality prawn feed and sharing practical farming knowledge from our own ponds.",
            },
            {
              icon: Eye,
              label: "Our vision",
              text: "To be a dependable name for prawn farmers — known for consistent feed, honest advice and responsible farming practices.",
            },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 100} className="relative overflow-hidden rounded-[32px] bg-white p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-aqua-500/10 blur-2xl" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-ocean-600 to-aqua-500 text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-navy-900 sm:text-3xl">{label}</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-ink">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Farming approach */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our farming approach"
            align="center"
            title="Simple routines, done properly, every day"
            description="Good prawn farming comes down to steady, careful pond management. These are the principles we follow on our ponds."
          />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 80} className="relative rounded-[28px] border border-navy-900/[0.07] bg-white p-7">
                <span className="font-display text-sm font-bold text-aqua-600">Step 0{i + 1}</span>
                <span className="mt-4 grid h-12 w-12 place-items-center rounded-2xl bg-aqua-50 text-ocean-600">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-ink">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Commitment to quality, with 3D prawn */}
      <section className="bg-deep overflow-hidden py-20 text-white sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Our commitment to quality"
              tone="light"
              title="Quality you can see in the pond"
              description="Quality for us means consistency: feed that behaves the same from bag to bag, ponds managed with the same care every crop, and clear, honest communication with every customer."
            />
            <Reveal as="ul" className="mt-8 space-y-3">
              {["Consistent feed sizes for each growth stage", "Careful storage and handling of feed", "Clear product information before you buy", "Help on WhatsApp whenever you need it"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-white/85">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-fresh-500/20 text-fresh-400">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </Reveal>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-10 rounded-full bg-aqua-500/25 blur-3xl" />
            <Prawn3D className="h-[340px] sm:h-[440px]" size={0.9} />
          </div>
        </div>
      </section>

      {/* Feed business */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[36px] sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image src="/images/feed-store.jpg" alt="Sacks stacked in a feed storage warehouse" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/90 p-5 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-ink">Feed range</p>
              <p className="mt-1 font-display text-xl font-bold text-navy-900">Starter · Grower · Finisher · Specialised</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our prawn feed business"
              title="Prawn feed for every stage of the crop"
              description="We supply prawn feed in a range of sizes for every stage — from fine starter crumble for newly stocked post-larvae to larger finisher pellets before harvest — plus specialised feeds for nursery and broodstock. Feed is available in standard bags and as bulk orders."
            />
            <Reveal className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-mist p-6">
                <HeartHandshake className="h-6 w-6 text-ocean-600" />
                <h3 className="mt-3 text-lg font-bold text-navy-900">Advice included</h3>
                <p className="mt-1 text-[15px] text-slate-ink">Not sure which feed to use? Tell us your stage and pond, and we&apos;ll suggest one.</p>
              </div>
              <div className="rounded-3xl bg-mist p-6">
                <Wheat className="h-6 w-6 text-ocean-600" />
                <h3 className="mt-3 text-lg font-bold text-navy-900">Bulk orders</h3>
                <p className="mt-1 text-[15px] text-slate-ink">Planning feed for a whole crop or several ponds? Ask us about bulk supply.</p>
              </div>
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/prawn-feed">
                View feed catalogue <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <WhatsAppButton message={whatsappMessages.bulk} label="Ask about bulk orders" />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
