import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { whatsappMessages } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

/** Floating WhatsApp chat button, shown on every page. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens WhatsApp)"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900 opacity-0 shadow-[0_10px_30px_-12px_rgba(7,26,44,0.45)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_14px_30px_-10px_rgba(18,140,74,0.75)] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp/60" />
        <WhatsAppIcon size={30} />
      </span>
    </a>
  );
}
