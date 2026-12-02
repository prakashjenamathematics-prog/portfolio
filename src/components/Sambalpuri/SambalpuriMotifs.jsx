import { useId } from "react";

/**
 * Authentic Sambalpuri Pasapalli + Bandha Rudraksha + Kumbha (Temple) woven border.
 * Traditional Odisha handloom dyes:
 * - Loom Charcoal (#1A1614)
 * - Sambalpuri Vermilion Crimson (#8C1D18)
 * - Tussar Zari Gold (#B4691E / #D49B42)
 * - Handloom Kora Ivory (#FBF8F1)
 */
export function SambalpuriTopBorder({ flip = false }) {
  const id = useId().replace(/:/g, "");
  const patternId = `sambalpuri-dhadi-${id}`;

  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg className="block w-full h-[26px]" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="64"
            height="26"
            patternUnits="userSpaceOnUse"
          >
            {/* Base charcoal loom band */}
            <rect width="64" height="26" fill="#1A1614" />

            {/* Top double zari gold & crimson selvedge */}
            <rect y="0" width="64" height="2" fill="#D49B42" />
            <rect y="2" width="64" height="1.5" fill="#8C1D18" />

            {/* Pasapalli checkerboard weave + stepped Bandha diamond */}
            <rect x="0" y="4" width="6" height="4" fill="#FBF8F1" />
            <rect x="6" y="4" width="6" height="4" fill="#8C1D18" />
            <rect x="12" y="4" width="6" height="4" fill="#FBF8F1" />
            <rect x="18" y="4" width="6" height="4" fill="#1A1614" />

            <rect x="0" y="8" width="6" height="4" fill="#8C1D18" />
            <rect x="6" y="8" width="6" height="4" fill="#FBF8F1" />
            <rect x="12" y="8" width="6" height="4" fill="#1A1614" />
            <rect x="18" y="8" width="6" height="4" fill="#FBF8F1" />

            {/* Center Bandha Rudraksha motif */}
            <polygon points="32,4 40,8 32,12 24,8" fill="#8C1D18" />
            <polygon points="32,5.5 36.5,8 32,10.5 27.5,8" fill="#FBF8F1" />
            <rect x="31" y="7" width="2" height="2" fill="#1A1614" />

            {/* Mirror Pasapalli squares */}
            <rect x="40" y="4" width="6" height="4" fill="#FBF8F1" />
            <rect x="46" y="4" width="6" height="4" fill="#8C1D18" />
            <rect x="52" y="4" width="6" height="4" fill="#FBF8F1" />
            <rect x="58" y="4" width="6" height="4" fill="#1A1614" />

            <rect x="40" y="8" width="6" height="4" fill="#8C1D18" />
            <rect x="46" y="8" width="6" height="4" fill="#FBF8F1" />
            <rect x="52" y="8" width="6" height="4" fill="#1A1614" />
            <rect x="58" y="8" width="6" height="4" fill="#FBF8F1" />

            {/* Lower crimson + gold dividing threads */}
            <rect y="12.5" width="64" height="2" fill="#8C1D18" />
            <rect y="14.5" width="64" height="1.5" fill="#D49B42" />

            {/* Kumbha (Temple Spire) serrated triangle edge */}
            <rect y="16" width="64" height="10" fill="#FBF8F1" />
            <polygon points="0,16 8,24.5 16,16" fill="#8C1D18" />
            <polygon points="16,16 24,24.5 32,16" fill="#1A1614" />
            <polygon points="32,16 40,24.5 48,16" fill="#8C1D18" />
            <polygon points="48,16 56,24.5 64,16" fill="#1A1614" />
            {/* Tiny Bandha dot inside each temple spire */}
            <rect x="7" y="18" width="2" height="2" fill="#FBF8F1" />
            <rect x="23" y="18" width="2" height="2" fill="#D49B42" />
            <rect x="39" y="18" width="2" height="2" fill="#FBF8F1" />
            <rect x="55" y="18" width="2" height="2" fill="#D49B42" />
          </pattern>
        </defs>
        <rect width="100%" height="26" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Vertical Pasapalli + stepped Bandha loom ribbon framing the portrait.
 */
export function PasapalliRibbon() {
  const id = useId().replace(/:/g, "");
  const patternId = `pasapalli-vert-${id}`;

  return (
    <div className="h-full w-[18px] shrink-0 overflow-hidden" aria-hidden="true">
      <svg className="block h-full w-[18px]">
        <defs>
          <pattern
            id={patternId}
            width="18"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <rect width="18" height="36" fill="#1A1614" />
            <rect x="0" y="0" width="2" height="36" fill="#8C1D18" />
            <rect x="16" y="0" width="2" height="36" fill="#D49B42" />

            {/* Stepped Bandha Ikat diamond */}
            <rect x="7" y="2" width="4" height="4" fill="#FBF8F1" />
            <rect x="5" y="6" width="8" height="4" fill="#8C1D18" />
            <rect x="7" y="6" width="4" height="4" fill="#FBF8F1" />
            <rect x="3" y="10" width="12" height="4" fill="#FBF8F1" />
            <rect x="7" y="10" width="4" height="4" fill="#1A1614" />
            <rect x="5" y="14" width="8" height="4" fill="#8C1D18" />
            <rect x="7" y="14" width="4" height="4" fill="#FBF8F1" />
            <rect x="7" y="18" width="4" height="4" fill="#FBF8F1" />

            {/* Pasapalli squares */}
            <rect x="3" y="25" width="6" height="5" fill="#FBF8F1" />
            <rect x="9" y="25" width="6" height="5" fill="#8C1D18" />
            <rect x="3" y="30" width="6" height="5" fill="#8C1D18" />
            <rect x="9" y="30" width="6" height="5" fill="#FBF8F1" />
          </pattern>
        </defs>
        <rect width="18" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Thin horizontal Pasapalli trim accent for featured handloom cards.
 */
export function SambalpuriCardTrim() {
  const id = useId().replace(/:/g, "");
  const patternId = `card-trim-${id}`;

  return (
    <div className="w-full h-[6px] overflow-hidden" aria-hidden="true">
      <svg className="block w-full h-[6px]" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="24"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <rect width="24" height="6" fill="#1A1614" />
            <rect x="0" y="0" width="6" height="3" fill="#8C1D18" />
            <rect x="6" y="0" width="6" height="3" fill="#FBF8F1" />
            <rect x="12" y="0" width="6" height="3" fill="#B4691E" />
            <rect x="18" y="0" width="6" height="3" fill="#FBF8F1" />
            <rect x="0" y="3" width="6" height="3" fill="#FBF8F1" />
            <rect x="6" y="3" width="6" height="3" fill="#8C1D18" />
            <rect x="12" y="3" width="6" height="3" fill="#FBF8F1" />
            <rect x="18" y="3" width="6" height="3" fill="#1A1614" />
          </pattern>
        </defs>
        <rect width="100%" height="6" fill={`url(#${patternId})`} />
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
      className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center gap-4 select-none"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#dfd6c5]" />
      <svg width="92" height="18" viewBox="0 0 92 18" fill="none">
        <polygon points="4,9 10,5 16,9 10,13" fill="#1A1614" />
        <polygon points="20,9 26,4 32,9 26,14" fill="#B4691E" />
        <rect x="25" y="8" width="2" height="2" fill="#FBF8F1" />
        <polygon points="36,9 46,1 56,9 46,17" fill="#8C1D18" />
        <polygon points="41,9 46,5 51,9 46,13" fill="#FBF8F1" />
        <rect x="44.5" y="7.5" width="3" height="3" fill="#1A1614" />
        <polygon points="60,9 66,4 72,9 66,14" fill="#B4691E" />
        <rect x="65" y="8" width="2" height="2" fill="#FBF8F1" />
        <polygon points="76,9 82,5 88,9 82,13" fill="#1A1614" />
      </svg>
      <div className="h-px flex-1 bg-[#dfd6c5]" />
    </div>
  );
}

/**
 * Subtle Bandha Ikat rosette medallion watermark for the hero sheet.
 */
export function BandhaMedallion({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="60,6 114,60 60,114 6,60"
        stroke="#8C1D18"
        strokeWidth="2"
      />
      <polygon
        points="60,18 102,60 60,102 18,60"
        stroke="#B4691E"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <polygon
        points="60,32 88,60 60,88 32,60"
        stroke="#1A1614"
        strokeWidth="1.5"
      />
      <polygon points="60,46 74,60 60,74 46,60" fill="#8C1D18" />
      <rect x="57" y="57" width="6" height="6" fill="#FBF8F1" />
    </svg>
  );
}

/**
 * Inline Sambalpuri diamond marker for section headings.
 */
export function BandhaBullet() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <polygon points="7,1 13,7 7,13 1,7" fill="#8C1D18" />
      <rect x="5.5" y="5.5" width="3" height="3" fill="#FBF8F1" />
    </svg>
  );
}
