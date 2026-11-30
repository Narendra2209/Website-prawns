import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { whatsappLink } from "@/lib/whatsapp";

export type ButtonVariant = "primary" | "whatsapp" | "light" | "outline-light" | "outline" | "navy";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-tight transition-all duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-r from-ocean-600 to-aqua-500 text-white shadow-[0_12px_30px_-12px_rgba(17,115,180,0.75)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(17,115,180,0.85)] hover:brightness-110",
  whatsapp:
    "bg-whatsapp text-white shadow-[0_12px_30px_-12px_rgba(37,211,102,0.8)] hover:-translate-y-0.5 hover:bg-[#20c25d] hover:shadow-[0_18px_40px_-14px_rgba(37,211,102,0.9)]",
  light: "bg-white text-navy-900 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-0.5 hover:bg-aqua-50",
  "outline-light": "border border-white/35 bg-white/5 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/15",
  outline: "border border-navy-900/15 bg-white text-navy-900 hover:border-ocean-500 hover:text-ocean-600",
  navy: "bg-navy-900 text-white hover:-translate-y-0.5 hover:bg-navy-800",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
}

/** Link styled as a button. External links (http…) open in a new tab. */
export function ButtonLink({ href, children, variant = "primary", size = "md", className = "", ariaLabel }: ButtonLinkProps) {
  const cls = buttonClasses(variant, size, className);
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
}

/** Opens WhatsApp (app on mobile, WhatsApp Web on desktop) with a pre-filled message. */
export function WhatsAppButton({
  message,
  label = "Enquire on WhatsApp",
  variant = "whatsapp",
  size = "md",
  className = "",
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, size, className)}
      aria-label={ariaLabel ?? `${label} (opens WhatsApp)`}
    >
      <WhatsAppIcon size={size === "sm" ? 17 : 20} />
      {label}
    </a>
  );
}
