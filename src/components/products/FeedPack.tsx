import { siteConfig } from "@/config/site";

interface FeedPackProps {
  name: string;
  category: string;
  pellet: string;
  weight: string;
  color: string;
  className?: string;
}

/** Product pack illustration, used when a product has no photo yet. */
export function FeedPack({ name, category, pellet, weight, color, className = "" }: FeedPackProps) {
  const id = name.replace(/[^a-z0-9]/gi, "").toLowerCase();
  const words = name.split(" ");
  const line1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
  const line2 = words.slice(Math.ceil(words.length / 2)).join(" ");
  return (
    <svg viewBox="0 0 200 250" className={className} role="img" aria-label={`${name} pack`}>
      <defs>
        <linearGradient id={`hdr-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#071a2c" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <linearGradient id={`shade-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.18" stopColor="#000" stopOpacity="0" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
        <clipPath id={`bag-${id}`}>
          <path d="M28 24 Q100 16 172 24 L178 226 Q100 236 22 226 Z" />
        </clipPath>
        <pattern id={`weave-${id}`} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0h4M0 0v4" stroke="#000" strokeOpacity="0.05" strokeWidth="0.6" />
        </pattern>
      </defs>

      <ellipse cx="100" cy="238" rx="78" ry="7" fill="#071a2c" opacity="0.18" />
      <g clipPath={`url(#bag-${id})`}>
        <rect x="0" y="0" width="200" height="250" fill="#f8f7f3" />
        <rect x="0" y="0" width="200" height="250" fill={`url(#weave-${id})`} />
        <path d="M0 0H200V88C150 104 70 76 0 96Z" fill={`url(#hdr-${id})`} />
        <text x="100" y="44" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" letterSpacing="2" opacity="0.85">
          PREMIUM PRAWN FEED
        </text>
        <text x="100" y="64" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" className="font-display">
          {siteConfig.name.toUpperCase()}
        </text>
        <g transform="translate(86 112) scale(1.15)" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2a3.28 3.28 0 003.227 1.798l6.17-.561A1 1 0 1119.614 8H8.5a6.44 6.44 0 00-5.63 9.75A6.5 6.5 0 008.5 21c1.38 0 2-.5 2.5-1" />
          <path d="M10 8a8.5 8.5 0 000 8" />
          <path d="M11 22c-.5-.5-1.12-1-2.5-1a1 1 0 010-5H12a7 7 0 007-7V8" />
          <path d="M8 16c-2 0-4.5-4-4-6" />
        </g>
        <text x="100" y="160" textAnchor="middle" fill="#071a2c" fontSize="17" fontWeight="800" className="font-display">
          {line1}
        </text>
        {line2 && (
          <text x="100" y="179" textAnchor="middle" fill="#071a2c" fontSize="17" fontWeight="800" className="font-display">
            {line2}
          </text>
        )}
        <text x="100" y={line2 ? 194 : 177} textAnchor="middle" fill={color} fontSize="7.5" fontWeight="700" letterSpacing="1.6">
          {category.toUpperCase()}
        </text>
        <rect x="62" y={line2 ? 199 : 183} width="76" height="14" rx="7" fill={color} />
        <text x="100" y={line2 ? 209 : 193} textAnchor="middle" fill="#fff" fontSize="7" fontWeight="700">
          PELLET {pellet}
        </text>
        <rect x="0" y="218" width="200" height="32" fill="#071a2c" />
        <rect x="0" y="216" width="200" height="2.5" fill={color} />
        <text x="40" y="231" fill="#fff" fontSize="7" fontWeight="700" opacity="0.8">
          NET WT.
        </text>
        <text x="160" y="232" textAnchor="end" fill="#fff" fontSize="11" fontWeight="800">
          {weight.toUpperCase()}
        </text>
        <rect x="0" y="0" width="200" height="250" fill={`url(#shade-${id})`} />
      </g>
      {/* stitched seam */}
      <path d="M26 22 Q100 13 174 22 L174 30 Q100 21 26 30 Z" fill="#e4e0d4" />
      <path d="M30 26 Q100 18 170 26" stroke="#b8b2a1" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
    </svg>
  );
}
