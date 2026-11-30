import { Building, Clock, Mail, MapPin, Phone, Navigation } from "lucide-react";
import { siteConfig, whatsappMessages } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = pageMetadata({
  title: "Contact Us – Prawn Feed & Prawn Farming Enquiries",
  description: `Contact ${siteConfig.name} for prawn feed prices, bulk orders and prawn farming enquiries. Call, email or chat with us on WhatsApp.`,
  path: "/contact",
  image: "/images/pond-aerator-line.jpg",
});

export default function ContactPage() {
  const a = siteConfig.address;
  const fullAddress = `${a.line1}, ${a.line2} – ${a.postalCode}, ${a.country}`;
  const waDisplay = `+${siteConfig.whatsappNumber.slice(0, 2)} ${siteConfig.whatsappNumber.slice(2)}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.mapQuery)}`;

  const items = [
    { icon: Building, label: "Company", value: siteConfig.name, href: undefined },
    { icon: Phone, label: "Phone", value: siteConfig.phoneDisplay, href: `tel:${siteConfig.phoneHref}` },
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: "Address", value: fullAddress, href: directions },
    { icon: Clock, label: "Business hours", value: siteConfig.businessHours, href: undefined },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        breadcrumb="Contact Us"
        title={
          <>
            Let&apos;s talk <span className="text-gradient">prawn feed</span> & farming
          </>
        }
        description="Ask about prices, pack sizes, bulk orders or our prawn farming work. WhatsApp is the quickest way to reach us."
        image="/images/pond-aerator-line.jpg"
        imageAlt="Paddlewheel aerators across a lined prawn pond"
      >
        <WhatsAppButton message={whatsappMessages.general} label="Chat on WhatsApp" size="lg" />
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-5">
            <a
              href={whatsappLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 overflow-hidden rounded-[28px] bg-linear-to-br from-[#128c4a] to-whatsapp p-6 text-white shadow-[0_30px_50px_-30px_rgba(18,140,74,0.8)] transition-transform duration-500 ease-out-expo hover:-translate-y-1"
            >
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/20">
                <WhatsAppIcon size={34} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white/80">WhatsApp</span>
                <span className="block font-display text-2xl font-bold">{waDisplay}</span>
                <span className="mt-1 block text-sm text-white/85">Tap to chat — opens WhatsApp</span>
              </span>
            </a>

            <ul className="divide-y divide-navy-900/[0.06] rounded-[28px] border border-navy-900/[0.07] bg-white px-6">
              {items.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-aqua-50 text-ocean-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-ink">{label}</span>
                      <span className="mt-0.5 block break-words font-semibold text-navy-900">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 py-5 transition-colors hover:text-ocean-600"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="rounded-[32px] border border-navy-900/[0.07] bg-white p-6 shadow-[0_40px_80px_-60px_rgba(7,26,44,0.6)] sm:p-10">
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">Send us an enquiry</h2>
            <p className="mb-8 mt-2 text-slate-ink">Fill in the form and we&apos;ll get back to you. Fields marked * are required.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-28" aria-labelledby="map-title">
        <div className="container-x">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Find us</p>
              <h2 id="map-title" className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
                Our location
              </h2>
            </div>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-ocean-600 hover:text-ocean-700"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-navy-900/[0.07] shadow-[0_40px_80px_-60px_rgba(7,26,44,0.6)]">
            <iframe
              title={`Map showing ${siteConfig.name}`}
              src={mapSrc}
              className="block h-[380px] w-full sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
