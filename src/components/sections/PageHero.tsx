import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  image: string;
  imageAlt: string;
  breadcrumb: string;
  children?: ReactNode;
  aside?: ReactNode;
}

/** Hero banner for inner pages: photo background, navy overlay, breadcrumb and optional side content. */
export function PageHero({ eyebrow, title, description, image, imageAlt, breadcrumb, children, aside }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-[76px] text-white">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-65" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-transparent to-navy-950/40" />

      <div className={`container-x relative grid items-center gap-10 py-16 sm:py-20 lg:py-24 ${aside ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
        <div className="max-w-2xl animate-fade-up">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-white/60">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {breadcrumb}
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8 text-aqua-400">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.04] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{description}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="relative">{aside}</div>}
      </div>

      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-8 w-full text-white sm:h-12">
        <path fill="currentColor" d="M0 40c160-26 320-34 480-18s320 40 480 30 320-34 480-30v38H0z" />
      </svg>
    </section>
  );
}
