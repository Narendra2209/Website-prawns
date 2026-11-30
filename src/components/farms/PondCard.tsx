import Image from "next/image";
import type { Pond } from "@/data/farms";
import { whatsappMessages } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/Button";

export function PondCard({ pond }: { pond: Pond }) {
  const [main, second] = pond.images;
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-[28px] border border-navy-900/[0.07] bg-white shadow-[0_20px_50px_-35px_rgba(7,26,44,0.45)]">
      <div className="relative aspect-[16/11] overflow-hidden bg-mist">
        <Image
          src={main}
          alt={`${pond.name} – prawn pond`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`object-cover transition-all duration-[1.1s] ease-out-expo group-hover:scale-105 ${second ? "group-hover:opacity-0" : ""}`}
        />
        {second && (
          <Image
            src={second}
            alt={`${pond.name} – second view`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-0 transition-all duration-[1.1s] ease-out-expo group-hover:scale-105 group-hover:opacity-100"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-transparent" />
        {pond.status && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-900 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-fresh-500" /> {pond.status}
          </span>
        )}
        <h3 className="absolute bottom-4 left-5 font-display text-2xl font-bold text-white">{pond.name}</h3>
        {second && (
          <span className="absolute bottom-5 right-5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            Hover for 2nd view
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[15px] leading-relaxed text-slate-ink">{pond.description}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {pond.details.map((d) => (
            <div key={d.label} className="rounded-2xl bg-mist px-4 py-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-ink">{d.label}</dt>
              <dd className="mt-1 font-bold text-navy-900">{d.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-6">
          <WhatsAppButton
            message={`${whatsappMessages.farm} (${pond.name})`}
            label={`Ask about ${pond.name}`}
            variant="outline"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
