import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig, whatsappMessages } from "@/config/site";
import { productCategories } from "@/data/products";
import { Logo } from "./Logo";
import { WhatsAppButton } from "@/components/ui/Button";
import { socialIcons, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = Object.entries(siteConfig.social).filter(([, url]) => Boolean(url));
  const waDisplay = `+${siteConfig.whatsappNumber.slice(0, 2)} ${siteConfig.whatsappNumber.slice(2)}`;

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(700px_300px_at_90%_0%,rgba(27,179,201,0.18),transparent_60%),radial-gradient(600px_300px_at_0%_100%,rgba(52,168,106,0.14),transparent_60%)]" />

      {/* WhatsApp CTA strip */}
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-bold sm:text-3xl">Have a question about prawn feed?</p>
            <p className="mt-2 text-white/65">Message us on WhatsApp for prices, pack sizes and availability.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.general} label="Chat on WhatsApp" size="lg" />
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">{siteConfig.description}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2.5" aria-label="Social media">
              {socials.map(([key, url]) => {
                const Icon = socialIcons[key];
                if (!Icon) return null;
                return (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${key[0].toUpperCase()}${key.slice(1)}`}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-aqua-400 hover:bg-aqua-500/15 hover:text-white"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-aqua-400">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[15px] text-white/70 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-aqua-400">Our Products</h2>
          <ul className="mt-5 space-y-3">
            {productCategories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/prawn-feed?category=${c.id}`}
                  className="inline-flex items-center gap-2.5 text-[15px] text-white/70 transition-colors hover:text-white"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink(whatsappMessages.bulk)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[15px] text-white/70 transition-colors hover:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-white/50" />
                Bulk Orders
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-aqua-400">Contact</h2>
          <ul className="mt-5 space-y-4 text-[15px] text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-aqua-400" />
              <address className="not-italic">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2} – {siteConfig.address.postalCode}
              </address>
            </li>
            <li>
              <a href={`tel:${siteConfig.phoneHref}`} className="flex gap-3 hover:text-white">
                <Phone className="h-5 w-5 shrink-0 text-aqua-400" /> {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 hover:text-white"
              >
                <WhatsAppIcon className="shrink-0 text-whatsapp" /> {waDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="flex gap-3 break-all hover:text-white">
                <Mail className="h-5 w-5 shrink-0 text-aqua-400" /> {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-aqua-400" /> {siteConfig.businessHours}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 pb-24 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Prawn Farming · Prawn Feed Supply · Aquaculture</p>
        </div>
      </div>
    </footer>
  );
}
