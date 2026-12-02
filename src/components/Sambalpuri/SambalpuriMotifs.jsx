import { useId } from "react";

/**
 * Authentic Sambalpuri Pasapalli + Kumbha (Temple) woven border strip.
 * Uses traditional Odisha handloom colors:
 * - Loom Charcoal (#1A1614)
 * - Sambalpuri Vermilion Crimson (#8C1D18)
 * - Tussar Gold (#B4691E)
 * - Handloom Ivory (#FBF8F1)
 */
export function SambalpuriTopBorder({ flip = false }) {
  const id = useId().replace(/:/g, "");
  const patternId = `sambalpuri-band-${id}`;

  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg className="block w-full h-[22px]" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            {/* Base handloom dark band */}
            <rect width="48" height="22" fill="#1A1614" />

            {/* Top gold weft thread */}
            <rect y="0" width="48" height="2" fill="#B4691E" />

            {/* Pasapalli checkerboard weave row */}
            <rect x="0" y="3" width="6" height="4" fill="#FBF8F1" />
            <rect x="6" y="3" width="6" height="4" fill="#8C1D18" />
            <rect x="12" y="3" width="6" height="4" fill="#FBF8F1" />
            <rect x="18" y="3" width="6" height="4" fill="#1A1614" />
            <rect x="24" y="3" width="6" height="4" fill="#FBF8F1" />
            <rect x="30" y="3" width="6" height="4" fill="#8C1D18" />
            <rect x="36" y="3" width="6" height="4" fill="#FBF8F1" />
            <rect x="42" y="3" width="6" height="4" fill="#1A1614" />

            <rect x="0" y="7" width="6" height="4" fill="#8C1D18" />
            <rect x="6" y="7" width="6" height="4" fill="#FBF8F1" />
            <rect x="12" y="7" width="6" height="4" fill="#1A1614" />
            <rect x="18" y="7" width="6" height="4" fill="#FBF8F1" />
            <rect x="24" y="7" width="6" height="4" fill="#8C1D18" />
            <rect x="30" y="7" width="6" height="4" fill="#FBF8F1" />
            <rect x="36" y="7" width="6" height="4" fill="#1A1614" />
            <rect x="42" y="7" width="6" height="4" fill="#FBF8F1" />

            {/* Crimson dividing line */}
            <rect y="11" width="48" height="2" fill="#8C1D18" />
            <rect y="13" width="48" height="1.5" fill="#B4691E" />

            {/* Kumbha (Temple Spire) serrated triangle edge */}
            <rect y="14.5" width="48" height="7.5" fill="#FBF8F1" />
            <polygon points="0,14.5 6,21 12,14.5" fill="#8C1D18" />
            <polygon points="12,14.5 18,21 24,14.5" fill="#1A1614" />
            <polygon points="24,14.5 30,21 36,14.5" fill="#8C1D18" />
            <polygon points="36,14.5 42,21 48,14.5" fill="#1A1614" />
            {/* Tiny ivory Bandha dot inside each temple spire */}
            <rect x="5" y="16" width="2" height="2" fill="#FBF8F1" />
            <rect x="17" y="16" width="2" height="2" fill="#B4691E" />
            <rect x="29" y="16" width="2" height="2" fill="#FBF8F1" />
            <rect x="41" y="16" width="2" height="2" fill="#B4691E" />
          </pattern>
        </defs>
        <rect width="100%" height="22" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Vertical Pasapalli handloom edge ribbon used along the portrait frame.
 */
export function PasapalliRibbon() {
  const id = useId().replace(/:/g, "");
  const patternId = `pasapalli-vert-${id}`;

  return (
    <div className="h-full w-[16px] shrink-0 overflow-hidden" aria-hidden="true">
      <svg className="block h-full w-[16px]">
        <defs>
          <pattern
            id={patternId}
            width="16"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <rect width="16" height="32" fill="#1A1614" />
            <rect x="0" y="0" width="2" height="32" fill="#8C1D18" />
            <rect x="14" y="0" width="2" height="32" fill="#B4691E" />

            {/* Stepped Bandha Ikat diamond */}
            <rect x="6" y="2" width="4" height="4" fill="#FBF8F1" />
            <rect x="4" y="6" width="8" height="4" fill="#8C1D18" />
            <rect x="6" y="6" width="4" height="4" fill="#FBF8F1" />
            <rect x="2" y="10" width="12" height="4" fill="#FBF8F1" />
            <rect x="6" y="10" width="4" height="4" fill="#1A1614" />
            <rect x="4" y="14" width="8" height="4" fill="#8C1D18" />
            <rect x="6" y="14" width="4" height="4" fill="#FBF8F1" />
            <rect x="6" y="18" width="4" height="4" fill="#FBF8F1" />

            {/* Pasapalli squares */}
            <rect x="3" y="24" width="5" height="4" fill="#FBF8F1" />
            <rect x="8" y="24" width="5" height="4" fill="#8C1D18" />
            <rect x="3" y="28" width="5" height="4" fill="#8C1D18" />
            <rect x="8" y="28" width="5" height="4" fill="#FBF8F1" />
          </pattern>
        </defs>
        <rect width="16" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Quiet woven Bandha (stepped ikat diamond) section divider.
 */
export function SambalpuriDivider() {
  return (
    <div
      className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center gap-4 select-none"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#dfd6c5]" />
      <svg width="72" height="16" viewBox="0 0 72 16" fill="none">
        {/* Left small stepped diamond */}
        <polygon points="8,8 14,4 20,8 14,12" fill="#B4691E" />
        <rect x="13" y="7" width="2" height="2" fill="#FBF8F1" />
        {/* Center Sambalpuri Bandha diamond */}
        <polygon points="26,8 36,1 46,8 36,15" fill="#8C1D18" />
        <polygon points="31,8 36,4.5 41,8 36,11.5" fill="#FBF8F1" />
        <rect x="34.5" y="6.5" width="3" height="3" fill="#1A1614" />
        {/* Right small stepped diamond */}
        <polygon points="52,8 58,4 64,8 58,12" fill="#B4691E" />
        <rect x="57" y="7" width="2" height="2" fill="#FBF8F1" />
      </svg>
      <div className="h-px flex-1 bg-[#dfd6c5]" />
    </div>
  );
}
