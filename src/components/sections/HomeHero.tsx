import Image from "next/image";
import { ArrowRight, ChevronDown, Rotate3d, Shrimp, Wheat, Droplets } from "lucide-react";
import { whatsappMessages } from "@/config/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { Farm3D } from "@/components/three/Scenes";

const points = [
  { icon: Shrimp, label: "Managed prawn ponds" },
  { icon: Wheat, label: "Starter to finisher feeds" },
  { icon: Droplets, label: "Water & feeding know-how" },
];

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy-950 text-white" aria-labelledby="hero-title">
      {/* Interactive 3D farm (photo shows first, and stays if 3D isn't supported) */}
      <div className="absolute inset-0 -z-20">
        <Farm3D
          className="h-full w-full"
          shift={0.22}
          fallback={
            <Image
              src="/images/hero-ponds-aerial.jpg"
              alt="Aerial view of commercial prawn farming ponds"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          }
        />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-navy-950/75 via-navy-950/45 to-navy-950/90 lg:bg-linear-to-r lg:from-navy-950/95 lg:via-navy-950/55 lg:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy-950/80 to-transparent" />

      <div className="container-x pointer-events-none relative flex min-h-[100svh] flex-col justify-center pb-36 pt-32 lg:pb-28">
        <div className="max-w-2xl">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[13px] font-semibold text-aqua-200 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-fresh-400" />
            Prawn Farming · Prawn Feed Supply
          </p>
          <h1
            id="hero-title"
            className="mt-6 animate-fade-up text-[2.6rem] font-extrabold leading-[1.02] [animation-delay:120ms] sm:text-6xl lg:text-[4.6rem]"
          >
            Growing Quality.
            <br />
            <span className="text-gradient">Delivering Excellence</span> in Prawn Farming.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-white/80 [animation-delay:240ms] sm:text-xl">
            Your trusted partner for quality prawn farming and premium prawn feed solutions.
          </p>
          <div className="pointer-events-auto mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <ButtonLink href="/prawn-farms" size="lg">
              Explore Our Farm <ArrowRight className="h-5 w-5" />
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.general} label="Enquire on WhatsApp" size="lg" />
          </div>
          <ul className="mt-10 flex animate-fade-up flex-wrap gap-x-6 gap-y-3 [animation-delay:480ms]">
            {points.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold text-white/80">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-aqua-400">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-6 hidden items-center gap-3 rounded-2xl border border-white/15 bg-navy-950/40 px-4 py-3 text-sm text-white/80 backdrop-blur-md lg:right-28 [@media(pointer:fine)]:lg:flex">
        <Rotate3d className="h-5 w-5 text-aqua-400" />
        <span>
          <strong className="block font-semibold text-white">Interactive 3D farm</strong>
          Drag to look around the ponds
        </span>
      </div>
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 lg:bottom-8"
        aria-label="Scroll to learn about us"
      >
        <ChevronDown className="h-5 w-5 animate-float" />
      </a>
    </section>
  );
}
