import { siteConfig } from "@/config/site";

/**
 * Builds a WhatsApp click-to-chat link.
 * wa.me opens the WhatsApp app on phones and WhatsApp Web / Desktop on computers.
 */
export function whatsappLink(message: string, number: string = siteConfig.whatsappNumber): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface EnquiryDetails {
  name: string;
  phone: string;
  email?: string;
  enquiryType: string;
  message: string;
}

/** Formats a contact-form enquiry into a readable WhatsApp message. */
export function enquiryMessage(d: EnquiryDetails): string {
  const lines = [
    `Hello ${siteConfig.name}, I have an enquiry from your website.`,
    "",
    `*Enquiry type:* ${d.enquiryType}`,
    `*Name:* ${d.name}`,
    `*Phone:* ${d.phone}`,
  ];
  if (d.email) lines.push(`*Email:* ${d.email}`);
  lines.push("", `*Message:*`, d.message);
  return lines.join("\n");
}
