import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: H = "h2",
  className = "",
  children,
}: SectionHeadingProps) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${center ? "justify-center" : ""} ${tone === "light" ? "text-aqua-400" : ""}`}>{eyebrow}</p>
      )}
      <H
        className={`mt-4 text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[2.85rem] ${
          tone === "light" ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </H>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === "light" ? "text-white/70" : "text-slate-ink"}`}>
          {description}
        </p>
      )}
      {children}
    </Reveal>
  );
}
