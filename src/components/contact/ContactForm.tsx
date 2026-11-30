"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CircleCheck, Mail, RotateCcw, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { enquiryMessage, whatsappLink, type EnquiryDetails } from "@/lib/whatsapp";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

export const enquiryTypes = ["Prawn Feed Enquiry", "Prawn Farming Enquiry", "Bulk Order", "General Enquiry"] as const;

const typeFromParam: Record<string, (typeof enquiryTypes)[number]> = {
  feed: "Prawn Feed Enquiry",
  farming: "Prawn Farming Enquiry",
  bulk: "Bulk Order",
  general: "General Enquiry",
};

type Errors = Partial<Record<keyof EnquiryDetails, string>>;

const empty: EnquiryDetails = { name: "", phone: "", email: "", enquiryType: "", message: "" };

function validate(d: EnquiryDetails): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your full name.";
  if (d.phone.replace(/\D/g, "").length < 8) e.phone = "Please enter a valid phone number.";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Please enter a valid email address.";
  if (!d.enquiryType) e.enquiryType = "Please choose an enquiry type.";
  if (d.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

const inputCls =
  "mt-2 block w-full rounded-2xl border bg-mist px-4 py-3.5 text-[15px] text-navy-900 outline-none transition placeholder:text-slate-ink/60 focus:bg-white focus:ring-4";

export function ContactForm() {
  const [data, setData] = useState<EnquiryDetails>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<EnquiryDetails | null>(null);

  // allow links like /contact?type=bulk to preselect the enquiry type
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && typeFromParam[t]) setData((d) => ({ ...d, enquiryType: typeFromParam[t] }));
  }, []);

  const set = (k: keyof EnquiryDetails) => (v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setSubmitted({ ...data, email: data.email?.trim() });
  };

  if (submitted) {
    const msg = enquiryMessage(submitted);
    const mail = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`${submitted.enquiryType} – ${submitted.name}`)}&body=${encodeURIComponent(msg.replace(/\*/g, ""))}`;
    return (
      <div className="animate-fade-up" role="status" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-fresh-50 text-fresh-600">
            <CircleCheck className="h-6 w-6" />
          </span>
          <div>
            <h3 className="font-display text-2xl font-bold text-navy-900">Your enquiry is ready</h3>
            <p className="text-slate-ink">Send it to us on WhatsApp for the fastest reply.</p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-navy-900/8 bg-mist p-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-ink">Message preview</p>
          <dl className="mt-3 grid gap-2 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="text-slate-ink">Enquiry type</dt>
              <dd className="font-semibold text-navy-900">{submitted.enquiryType}</dd>
            </div>
            <div>
              <dt className="text-slate-ink">Name</dt>
              <dd className="font-semibold text-navy-900">{submitted.name}</dd>
            </div>
            <div>
              <dt className="text-slate-ink">Phone</dt>
              <dd className="font-semibold text-navy-900">{submitted.phone}</dd>
            </div>
            {submitted.email && (
              <div>
                <dt className="text-slate-ink">Email</dt>
                <dd className="break-all font-semibold text-navy-900">{submitted.email}</dd>
              </div>
            )}
            <div className="sm:col-span-2">
              <dt className="text-slate-ink">Message</dt>
              <dd className="whitespace-pre-line font-semibold text-navy-900">{submitted.message}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className={buttonClasses("whatsapp", "lg", "w-full")}>
            <WhatsAppIcon size={20} /> Send on WhatsApp
          </a>
          <a href={mail} className={buttonClasses("outline", "lg", "w-full")}>
            <Mail className="h-5 w-5" /> Send by email instead
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setData(empty);
          }}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ocean-600 hover:text-ocean-700"
        >
          <RotateCcw className="h-4 w-4" /> Start a new enquiry
        </button>
      </div>
    );
  }

  const err = (k: keyof EnquiryDetails) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 text-sm font-medium text-coral-500">
        {errors[k]}
      </p>
    ) : null;
  const ring = (k: keyof EnquiryDetails) =>
    errors[k] ? "border-coral-400 focus:ring-coral-400/20" : "border-navy-900/10 focus:border-aqua-500 focus:ring-aqua-500/15";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="f-name" className="text-sm font-semibold text-navy-900">
          Full Name <span className="text-coral-500">*</span>
        </label>
        <input
          id="f-name"
          autoComplete="name"
          value={data.name}
          onChange={(e) => set("name")(e.target.value)}
          className={`${inputCls} ${ring("name")}`}
          placeholder="Your full name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "e-name" : undefined}
        />
        {err("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="text-sm font-semibold text-navy-900">
          Phone Number <span className="text-coral-500">*</span>
        </label>
        <input
          id="f-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={data.phone}
          onChange={(e) => set("phone")(e.target.value)}
          className={`${inputCls} ${ring("phone")}`}
          placeholder="+91 98765 43210"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "e-phone" : undefined}
        />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-email" className="text-sm font-semibold text-navy-900">
          Email Address <span className="font-normal text-slate-ink">(optional)</span>
        </label>
        <input
          id="f-email"
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={(e) => set("email")(e.target.value)}
          className={`${inputCls} ${ring("email")}`}
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "e-email" : undefined}
        />
        {err("email")}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold text-navy-900">
          Enquiry Type <span className="text-coral-500">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-2.5" id="f-enquiryType" tabIndex={-1}>
          {enquiryTypes.map((t) => {
            const on = data.enquiryType === t;
            return (
              <label
                key={t}
                className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                  on ? "border-ocean-500 bg-aqua-50 text-ocean-700 ring-4 ring-aqua-500/10" : "border-navy-900/10 bg-mist text-navy-900 hover:border-navy-900/25"
                }`}
              >
                <input
                  type="radio"
                  name="enquiryType"
                  value={t}
                  checked={on}
                  onChange={() => set("enquiryType")(t)}
                  className="h-4 w-4 accent-ocean-600"
                />
                {t}
              </label>
            );
          })}
        </div>
        {err("enquiryType")}
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="text-sm font-semibold text-navy-900">
          Message <span className="text-coral-500">*</span>
        </label>
        <textarea
          id="f-message"
          rows={5}
          value={data.message}
          onChange={(e) => set("message")(e.target.value)}
          className={`${inputCls} resize-y ${ring("message")}`}
          placeholder="Tell us what you need — feed type, quantity, pond size, location…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "e-message" : undefined}
        />
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
          <Send className="h-5 w-5" /> Submit Enquiry
        </button>
        <p className="mt-3 text-sm text-slate-ink">
          After you submit, you can send your enquiry straight to our WhatsApp with all details filled in.
        </p>
      </div>
    </form>
  );
}
