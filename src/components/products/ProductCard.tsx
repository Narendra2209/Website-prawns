import Image from "next/image";
import { Layers, Package, Ruler } from "lucide-react";
import type { Product, ProductCategory } from "@/data/products";
import { whatsappMessages } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/Button";
import { FeedPack } from "./FeedPack";

export function ProductCard({ product, category }: { product: Product; category?: ProductCategory }) {
  const color = category?.color ?? "#1173b4";
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-[28px] border border-navy-900/[0.07] bg-white shadow-[0_20px_50px_-35px_rgba(7,26,44,0.45)]">
      <div
        className="relative flex aspect-[5/4] items-end justify-center overflow-hidden"
        style={{
          background: `radial-gradient(120% 90% at 50% 100%, ${color}26, transparent 60%), linear-gradient(180deg, #f6fafb, #eaf3f6)`,
        }}
      >
        {/* subtle pellet texture */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#8a5a2c_1.3px,transparent_1.6px)] [background-size:18px_18px] [mask-image:linear-gradient(to_top,black,transparent_55%)]"
        />
        <span
          className="absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
          style={{ background: color }}
        >
          {category?.short ?? product.category}
        </span>
        <span className="absolute right-4 top-4 z-10 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-navy-900 backdrop-blur">
          {product.pelletSize}
        </span>
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} – ${category?.name ?? "prawn feed"}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          />
        ) : (
          <FeedPack
            name={product.name}
            category={category?.name ?? product.category}
            pellet={product.pelletSize}
            weight={[...product.packaging].reverse().find((s) => /\d/.test(s)) ?? ""}
            color={color}
            className="relative mb-[-6px] h-[88%] w-auto drop-shadow-[0_18px_22px_rgba(7,26,44,0.22)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:rotate-[-2deg]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color }}>
          {category?.name ?? product.category}
        </p>
        <h3 className="mt-2 text-xl font-bold text-navy-900">{product.name}</h3>
        <p className="mt-1 text-sm font-medium text-slate-ink">
          {product.feedType} · {product.stage}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-ink">{product.description}</p>

        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-mist px-3.5 py-3">
            <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-ink">
              <Ruler className="h-3.5 w-3.5" /> Pellet size
            </dt>
            <dd className="mt-1 font-bold text-navy-900">{product.pelletSize}</dd>
          </div>
          <div className="rounded-2xl bg-mist px-3.5 py-3">
            <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-ink">
              <Layers className="h-3.5 w-3.5" /> Feed type
            </dt>
            <dd className="mt-1 font-bold text-navy-900">{product.feedType}</dd>
          </div>
        </dl>

        <div className="mt-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-ink">
            <Package className="h-3.5 w-3.5" /> Available packaging
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {product.packaging.map((p) => (
              <li key={p} className="rounded-full border border-navy-900/10 px-3 py-1 text-sm font-semibold text-navy-900">
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <WhatsAppButton
            message={whatsappMessages.product(product.name)}
            label="Enquire on WhatsApp"
            className="w-full"
            ariaLabel={`Enquire about ${product.name} on WhatsApp`}
          />
        </div>
      </div>
    </article>
  );
}
