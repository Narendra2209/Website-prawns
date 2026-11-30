import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { whatsappMessages } from "@/config/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection({
  title = "Looking for Quality Prawn Feed or Prawn Farming Solutions?",
  description = "Get in touch with our team today to discuss your requirements.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[36px] bg-navy-900 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <Image src="/images/pond-sunset.jpg" alt="" fill sizes="(min-width: 1240px) 1240px, 100vw" className="-z-20 object-cover opacity-40" />
          <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy-950/95 via-navy-900/80 to-ocean-700/60" />
          <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-aqua-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 -z-10 h-72 w-72 rounded-full bg-fresh-500/25 blur-3xl" />

          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">{description}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="light" size="lg">
              Contact Us <ArrowRight className="h-5 w-5" />
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.general} label="Chat on WhatsApp" size="lg" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
