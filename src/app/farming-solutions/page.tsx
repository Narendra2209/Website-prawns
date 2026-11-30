import Image from "next/image";
import { CircleCheck, Droplets, Fish, Shovel, TrendingUp, WavesHorizontal, Wheat, type LucideIcon } from "lucide-react";
import { siteConfig, whatsappMessages } from "@/config/site";
import { activeSolutions, type SolutionIcon } from "@/data/solutions";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { PondExplorer } from "@/components/sections/PondExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "Prawn Farming Solutions – Pond, Water & Feeding Management",
  description: `Prawn farming solutions from ${siteConfig.name}: pond preparation, water quality management, feeding management, growth management and harvesting.`,
  path: "/farming-solutions",
  image: "/images/pond-aerators-2.jpg",
});

const icons: Record<SolutionIcon, LucideIcon> = {
  waves: WavesHorizontal,
  shovel: Shovel,
  droplets: Droplets,
  wheat: Wheat,
  trending: TrendingUp,
  fish: Fish,
};

export default function FarmingSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Farming solutions"
        breadcrumb="Farming Solutions"
        title={
          <>
            Practical help for <span className="text-gradient">better crops</span>
          </>
        }
        description="From preparing the pond to harvest day — the farming work we carry out and the support we offer to prawn farmers."
        image="/images/pond-aerators-2.jpg"
        imageAlt="Row of paddlewheel aerators splashing in a prawn pond"
      >
        <ButtonLink href="#explorer" size="lg">
          Explore the 3D pond
        </ButtonLink>
        <WhatsAppButton message={whatsappMessages.general} label="Talk to us" size="lg" variant="outline-light" />
      </PageHero>

      <section id="explorer" className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Inside a prawn pond"
            align="center"
            title="A prawn pond, cut open in 3D"
            description="See where each part of pond management happens — aeration, water testing, feed trays, prawn growth and the harvest gate. Click a number to read more."
          />
          <Reveal className="mt-12">
            <PondExplorer />
          </Reveal>
        </div>
      </section>

      <section className="bg-water py-20 sm:py-28">
        <div className="container-x space-y-6">
          {activeSolutions.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal
                key={s.id}
                as="article"
                className="grid overflow-hidden rounded-[32px] border border-navy-900/[0.06] bg-white shadow-[0_30px_60px_-50px_rgba(7,26,44,0.6)] lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div id={`solution-${s.id}`} className={`relative min-h-[260px] ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                  <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white font-display font-bold text-ocean-700 shadow-lg">
                    {i + 1}
                  </span>
                </div>
                <div className="p-7 sm:p-10 lg:p-12">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-ocean-600 to-aqua-500 text-white">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 text-2xl font-bold text-navy-900 sm:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-slate-ink">{s.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 font-medium text-navy-900">
                        <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-fresh-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <WhatsAppButton message={whatsappMessages.solution(s.title.toLowerCase())} label={`Discuss ${s.title}`} variant="outline" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTASection
        title="Planning your next crop?"
        description="Tell us about your ponds and we'll talk through feed and pond management with you."
      />
    </>
  );
}
