"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig, whatsappMessages } from "@/config/site";
import { Logo } from "./Logo";
import { WhatsAppButton } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { whatsappLink } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
        solid
          ? "bg-white/90 shadow-[0_10px_30px_-20px_rgba(7,26,44,0.45)] backdrop-blur-xl"
          : "bg-linear-to-b from-navy-950/60 to-transparent"
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 2xl:gap-1">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-semibold transition-colors 2xl:px-3.5 ${
                      solid
                        ? active
                          ? "text-ocean-600"
                          : "text-navy-900/80 hover:text-ocean-600"
                        : active
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                    }`}
                  >
                    {l.label}
                    <span
                      className={`absolute inset-x-2.5 -bottom-0.5 2xl:inset-x-3.5 h-0.5 origin-left rounded-full bg-linear-to-r from-aqua-500 to-fresh-500 transition-transform duration-500 ease-out-expo ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className={`hidden h-11 w-11 place-items-center rounded-full border transition-colors 2xl:grid ${
              solid ? "border-navy-900/10 text-navy-900 hover:border-ocean-500 hover:text-ocean-600" : "border-white/25 text-white hover:bg-white/10"
            }`}
            aria-label={`Call ${siteConfig.phoneDisplay}`}
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <span className="hidden sm:block">
            <WhatsAppButton message={whatsappMessages.general} label="WhatsApp Enquiry" size="sm" />
          </span>
          <a
            href={whatsappLink(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 place-items-center rounded-full bg-whatsapp text-white sm:hidden"
            aria-label="WhatsApp enquiry (opens WhatsApp)"
          >
            <WhatsAppIcon size={20} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors xl:hidden ${
              solid ? "border-navy-900/10 text-navy-900" : "border-white/25 text-white"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

    </header>
    {/* Mobile menu */}
    <div
      id="mobile-menu"
      className={`fixed inset-x-0 bottom-0 top-[76px] z-[45] overflow-y-auto bg-white transition-[opacity,transform] duration-500 ease-out-expo xl:hidden ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
      }`}
    >
      <nav aria-label="Mobile navigation" className="container-x flex min-h-full flex-col py-6">
        <ul className="divide-y divide-navy-900/5">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`flex items-center justify-between py-4 font-display text-2xl font-semibold transition-colors ${
                  isActive(l.href) ? "text-ocean-600" : "text-navy-900 hover:text-ocean-600"
                }`}
                style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
              >
                {l.label}
                <ArrowUpRight className="h-5 w-5 opacity-40" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto grid gap-3 pt-8">
          <WhatsAppButton message={whatsappMessages.general} label="Chat on WhatsApp" size="lg" className="w-full" />
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-navy-900/15 font-semibold text-navy-900"
          >
            <Phone className="h-5 w-5" /> {siteConfig.phoneDisplay}
          </a>
        </div>
      </nav>
    </div>
    </>
  );
}
