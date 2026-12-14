import { useId } from "react";

/**
 * Authentic Odisha Sambalpuri Bandha (Ikat) & Pasapalli textile border strip.
 * Incorporates:
 * - Pasapalli stepped checkerboard squares
 * - Phula (floral stepped ikat diamond)
 * - Chakra (stepped 8-point wheel)
 * - Kumbha temple triangles
 * Colors: Indigo-Black (#100E12), Kumkum Red (#C83E2B), Haldi Gold (#E2A03F), Raw Ivory (#F4EFE6).
 */
export function SambalpuriTopBorder({ flip = false }) {
  const id = useId().replace(/:/g, "");
  const patternId = `sambalpuri-loom-${id}`;

  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg className="block w-full h-[24px]" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="80"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            {/* Base indigo-black handloom warp */}
            <rect width="80" height="24" fill="#100E12" />

            {/* Top Haldi zari gold & Kumkum selvedge threads */}
            <rect y="0" width="80" height="2" fill="#E2A03F" />
            <rect y="2" width="80" height="1.5" fill="#C83E2B" />

            {/* Left Pasapalli checkerboard */}
            <rect x="0" y="4" width="5" height="4" fill="#F4EFE6" />
            <rect x="5" y="4" width="5" height="4" fill="#C83E2B" />
            <rect x="10" y="4" width="5" height="4" fill="#F4EFE6" />
            <rect x="15" y="4" width="5" height="4" fill="#18151C" />

            <rect x="0" y="8" width="5" height="4" fill="#C83E2B" />
            <rect x="5" y="8" width="5" height="4" fill="#F4EFE6" />
            <rect x="10" y="8" width="5" height="4" fill="#18151C" />
            <rect x="15" y="8" width="5" height="4" fill="#F4EFE6" />

            {/* Center Phula (stepped floral ikat) diamond */}
            <polygon points="40,3.5 50,8 40,12.5 30,8" fill="#C83E2B" />
            <polygon points="40,5.2 46,8 40,10.8 34,8" fill="#F4EFE6" />
            <rect x="38.5" y="6.8" width="3" height="2.4" fill="#E2A03F" />
            <rect x="24" y="7" width="3" height="2" fill="#E2A03F" />
            <rect x="53" y="7" width="3" height="2" fill="#E2A03F" />

            {/* Right Pasapalli checkerboard */}
            <rect x="60" y="4" width="5" height="4" fill="#F4EFE6" />
            <rect x="65" y="4" width="5" height="4" fill="#C83E2B" />
            <rect x="70" y="4" width="5" height="4" fill="#F4EFE6" />
            <rect x="75" y="4" width="5" height="4" fill="#18151C" />

            <rect x="60" y="8" width="5" height="4" fill="#C83E2B" />
            <rect x="65" y="8" width="5" height="4" fill="#F4EFE6" />
            <rect x="70" y="8" width="5" height="4" fill="#18151C" />
            <rect x="75" y="8" width="5" height="4" fill="#F4EFE6" />

            {/* Lower Kumkum + Haldi dividing weft */}
            <rect y="13" width="80" height="1.5" fill="#C83E2B" />
            <rect y="14.5" width="80" height="1" fill="#E2A03F" />

            {/* Kumbha (Temple Spire) serrated triangle edge */}
            <polygon points="0,15.5 8,23 16,15.5" fill="#C83E2B" />
            <polygon points="16,15.5 24,23 32,15.5" fill="#25222B" />
            <polygon points="32,15.5 40,23 48,15.5" fill="#E2A03F" />
            <polygon points="48,15.5 56,23 64,15.5" fill="#25222B" />
            <polygon points="64,15.5 72,23 80,15.5" fill="#C83E2B" />
            <rect x="7" y="17" width="2" height="2" fill="#F4EFE6" />
            <rect x="23" y="17" width="2" height="2" fill="#E2A03F" />
            <rect x="39" y="17" width="2" height="2" fill="#100E12" />
            <rect x="55" y="17" width="2" height="2" fill="#E2A03F" />
            <rect x="71" y="17" width="2" height="2" fill="#F4EFE6" />
          </pattern>
        </defs>
        <rect width="100%" height="24" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Fine Pasapalli geometric corner inlays placed inside Matte Charcoal Loom cards.
 */
export function PasapalliCornerInlays() {
  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      {/* Top-Left stepped Pasapalli corner */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        className="absolute top-1.5 left-1.5 opacity-80"
      >
        <rect x="0" y="0" width="5" height="5" fill="#C83E2B" />
        <rect x="6" y="0" width="4" height="4" fill="#E2A03F" />
        <rect x="0" y="6" width="4" height="4" fill="#E2A03F" />
        <rect x="6" y="6" width="3" height="3" fill="#F4EFE6" opacity="0.45" />
      </svg>

      {/* Top-Right stepped Pasapalli corner */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        className="absolute top-1.5 right-1.5 opacity-80"
      >
        <rect x="13" y="0" width="5" height="5" fill="#C83E2B" />
        <rect x="8" y="0" width="4" height="4" fill="#E2A03F" />
        <rect x="14" y="6" width="4" height="4" fill="#E2A03F" />
        <rect x="9" y="6" width="3" height="3" fill="#F4EFE6" opacity="0.45" />
      </svg>
    </div>
  );
}

/**
 * Horizontal Pasapalli trim accent bar for flagship cards.
 */
export function SambalpuriCardTrim() {
  const id = useId().replace(/:/g, "");
  const patternId = `card-trim-dark-${id}`;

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
            <rect width="24" height="6" fill="#100E12" />
            <rect x="0" y="0" width="6" height="3" fill="#C83E2B" />
            <rect x="6" y="0" width="6" height="3" fill="#F4EFE6" />
            <rect x="12" y="0" width="6" height="3" fill="#E2A03F" />
            <rect x="18" y="0" width="6" height="3" fill="#25222B" />
            <rect x="0" y="3" width="6" height="3" fill="#F4EFE6" />
            <rect x="6" y="3" width="6" height="3" fill="#C83E2B" />
            <rect x="12" y="3" width="6" height="3" fill="#25222B" />
            <rect x="18" y="3" width="6" height="3" fill="#E2A03F" />
          </pattern>
        </defs>
        <rect width="100%" height="6" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Structural Sambalpuri Section Divider featuring Shankha (conch), Chakra (wheel), and Phula (floral ikat).
 */
export function SambalpuriDivider() {
  return (
    <div
      className="site-container flex items-center gap-3 sm:gap-4 select-none"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E2A03F]/30 to-[#E2A03F]/45" />
      <svg width="132" height="22" viewBox="0 0 132 22" fill="none">
        {/* Left Shankha (stylized geometric conch spiral) */}
        <path
          d="M10 11 C10 6.5 14 4 19 5.5 C23 6.8 24.5 11 21.5 14.5 C19 17 14 16 14 12.5 C14 10 16.5 9 18.5 10.5"
          stroke="#E2A03F"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <polygon points="4,11 9,8.5 9,13.5" fill="#C83E2B" />

        {/* Left Phula diamond */}
        <polygon points="34,11 41,5 48,11 41,17" fill="#C83E2B" />
        <rect x="39.5" y="9.5" width="3" height="3" fill="#F4EFE6" />

        {/* Center Chakra (8-point stepped ikat wheel) */}
        <circle cx="66" cy="11" r="8.5" stroke="#E2A03F" strokeWidth="1.2" />
        <polygon points="66,1.5 68.5,8.5 75.5,11 68.5,13.5 66,20.5 63.5,13.5 56.5,11 63.5,8.5" fill="#C83E2B" />
        <circle cx="66" cy="11" r="2.6" fill="#F4EFE6" />
        <circle cx="66" cy="11" r="1.2" fill="#100E12" />

        {/* Right Phula diamond */}
        <polygon points="84,11 91,5 98,11 91,17" fill="#C83E2B" />
        <rect x="89.5" y="9.5" width="3" height="3" fill="#F4EFE6" />

        {/* Right Shankha (mirrored conch) */}
        <path
          d="M122 11 C122 6.5 118 4 113 5.5 C109 6.8 107.5 11 110.5 14.5 C113 17 118 16 118 12.5 C118 10 115.5 9 113.5 10.5"
          stroke="#E2A03F"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <polygon points="128,11 123,8.5 123,13.5" fill="#C83E2B" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E2A03F]/30 to-[#E2A03F]/45" />
    </div>
  );
}

/**
 * Inline Sambalpuri Phula diamond marker for section headings.
 */
export function BandhaBullet() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <polygon points="8,1 15,8 8,15 1,8" fill="#C83E2B" />
      <polygon points="8,4 12,8 8,12 4,8" fill="#E2A03F" />
      <rect x="6.75" y="6.75" width="2.5" height="2.5" fill="#100E12" />
    </svg>
  );
}
