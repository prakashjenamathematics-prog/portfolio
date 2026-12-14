import { useId } from "react";

/**
 * Full-page authentic Odisha Sambalpuri Bandha (Ikat) & Pasapalli woven background
 * rendered delicately over a clean luminous white cotton canvas so that every
 * iPhone-style frosted glass card gently blurs the Sambalpuri weave behind it.
 */
export function SambalpuriPageBackdrop() {
  const id = useId().replace(/:/g, "");
  const weaveId = `sambalpuri-bg-weave-${id}`;
  const sidePaaraId = `sambalpuri-side-paara-${id}`;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Full-field Sambalpuri Ikat & Pasapalli woven lattice on white */}
      <svg className="h-full w-full opacity-[0.16]">
        <defs>
          <pattern
            id={weaveId}
            width="128"
            height="128"
            patternUnits="userSpaceOnUse"
          >
            {/* Fine handloom cotton warp-and-weft threads */}
            <path
              d="M0 16 H128 M0 48 H128 M0 80 H128 M0 112 H128 M16 0 V128 M48 0 V128 M80 0 V128 M112 0 V128"
              stroke="#C78A2B"
              strokeWidth="0.6"
              opacity="0.35"
            />

            {/* Diagonal Bandha ikat guide lines */}
            <path
              d="M0 64 L64 0 L128 64 L64 128 Z"
              fill="none"
              stroke="#A8241C"
              strokeWidth="1"
              opacity="0.55"
            />

            {/* Center Phula (stepped Sambalpuri floral diamond) */}
            <polygon
              points="64,34 94,64 64,94 34,64"
              fill="none"
              stroke="#A8241C"
              strokeWidth="1.35"
            />
            <polygon
              points="64,44 84,64 64,84 44,64"
              fill="#A8241C"
              opacity="0.22"
            />
            <polygon
              points="64,51 77,64 64,77 51,64"
              fill="#FAF8F4"
              opacity="0.9"
            />
            <polygon
              points="64,56 72,64 64,72 56,64"
              fill="#C78A2B"
              opacity="0.7"
            />
            <rect x="62" y="62" width="4" height="4" fill="#1F1918" opacity="0.65" />

            {/* Stepped Pasapalli checkerboard clusters at 4 corners */}
            <g opacity="0.65">
              <rect x="0" y="0" width="8" height="8" fill="#1F1918" />
              <rect x="8" y="0" width="8" height="8" fill="#A8241C" />
              <rect x="0" y="8" width="8" height="8" fill="#A8241C" />
              <rect x="8" y="8" width="8" height="8" fill="#C78A2B" />

              <rect x="112" y="0" width="8" height="8" fill="#A8241C" />
              <rect x="120" y="0" width="8" height="8" fill="#1F1918" />
              <rect x="112" y="8" width="8" height="8" fill="#C78A2B" />
              <rect x="120" y="8" width="8" height="8" fill="#A8241C" />

              <rect x="0" y="112" width="8" height="8" fill="#A8241C" />
              <rect x="8" y="112" width="8" height="8" fill="#C78A2B" />
              <rect x="0" y="120" width="8" height="8" fill="#1F1918" />
              <rect x="8" y="120" width="8" height="8" fill="#A8241C" />

              <rect x="112" y="112" width="8" height="8" fill="#C78A2B" />
              <rect x="120" y="112" width="8" height="8" fill="#A8241C" />
              <rect x="112" y="120" width="8" height="8" fill="#A8241C" />
              <rect x="120" y="120" width="8" height="8" fill="#1F1918" />
            </g>

            {/* Mini Chakra dots along cardinal weave axes */}
            <circle cx="64" cy="14" r="3" fill="#C78A2B" opacity="0.7" />
            <circle cx="64" cy="114" r="3" fill="#C78A2B" opacity="0.7" />
            <circle cx="14" cy="64" r="3" fill="#C78A2B" opacity="0.7" />
            <circle cx="114" cy="64" r="3" fill="#C78A2B" opacity="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${weaveId})`} />
      </svg>

      {/* Left & Right Authentic Vertical Sambalpuri Paara Selvedge Borders (Desktop) */}
      <svg className="hidden 2xl:block fixed top-0 left-0 h-full w-6 opacity-35">
        <defs>
          <pattern
            id={sidePaaraId}
            width="24"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <rect width="24" height="48" fill="#FAF8F4" />
            <rect x="0" y="0" width="3" height="48" fill="#A8241C" />
            <rect x="4" y="0" width="1.5" height="48" fill="#C78A2B" />
            <polygon points="7,0 20,12 7,24" fill="#A8241C" />
            <polygon points="7,24 20,36 7,48" fill="#1F1918" />
            <rect x="10" y="10" width="3" height="4" fill="#FAF8F4" />
            <rect x="10" y="34" width="3" height="4" fill="#C78A2B" />
          </pattern>
        </defs>
        <rect width="24" height="100%" fill={`url(#${sidePaaraId})`} />
      </svg>

      <svg className="hidden 2xl:block fixed top-0 right-0 h-full w-6 opacity-35 scale-x-[-1]">
        <rect width="24" height="100%" fill={`url(#${sidePaaraId})`} />
      </svg>
    </div>
  );
}

/**
 * Authentic Odisha Sambalpuri Bandha & Pasapalli woven border strip
 * tuned for the luminous White & Sambalpuri theme.
 */
export function SambalpuriTopBorder({ flip = false }) {
  const id = useId().replace(/:/g, "");
  const patternId = `sambalpuri-loom-light-${id}`;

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
            <rect width="80" height="24" fill="#FAF8F4" />
            {/* Crimson & Haldi Zari top weave */}
            <rect y="0" width="80" height="2.2" fill="#A8241C" />
            <rect y="2.2" width="80" height="1.4" fill="#C78A2B" />

            {/* Left Pasapalli checkerboard */}
            <rect x="0" y="4" width="5" height="4" fill="#171312" />
            <rect x="5" y="4" width="5" height="4" fill="#FAF8F4" />
            <rect x="10" y="4" width="5" height="4" fill="#A8241C" />
            <rect x="15" y="4" width="5" height="4" fill="#FAF8F4" />

            <rect x="0" y="8" width="5" height="4" fill="#FAF8F4" />
            <rect x="5" y="8" width="5" height="4" fill="#A8241C" />
            <rect x="10" y="8" width="5" height="4" fill="#FAF8F4" />
            <rect x="15" y="8" width="5" height="4" fill="#171312" />

            {/* Center Phula stepped ikat diamond */}
            <polygon points="40,3.5 50,8 40,12.5 30,8" fill="#A8241C" />
            <polygon points="40,5.2 46,8 40,10.8 34,8" fill="#FAF8F4" />
            <rect x="38.5" y="6.8" width="3" height="2.4" fill="#C78A2B" />
            <rect x="24" y="7" width="3" height="2" fill="#C78A2B" />
            <rect x="53" y="7" width="3" height="2" fill="#C78A2B" />

            {/* Right Pasapalli checkerboard */}
            <rect x="60" y="4" width="5" height="4" fill="#171312" />
            <rect x="65" y="4" width="5" height="4" fill="#FAF8F4" />
            <rect x="70" y="4" width="5" height="4" fill="#A8241C" />
            <rect x="75" y="4" width="5" height="4" fill="#FAF8F4" />

            <rect x="60" y="8" width="5" height="4" fill="#FAF8F4" />
            <rect x="65" y="8" width="5" height="4" fill="#A8241C" />
            <rect x="70" y="8" width="5" height="4" fill="#FAF8F4" />
            <rect x="75" y="8" width="5" height="4" fill="#171312" />

            {/* Dividing weft */}
            <rect y="12.8" width="80" height="1.5" fill="#171312" />
            <rect y="14.3" width="80" height="1.2" fill="#C78A2B" />

            {/* Kumbha serrated temple spires */}
            <polygon points="0,15.5 8,23 16,15.5" fill="#A8241C" />
            <polygon points="16,15.5 24,23 32,15.5" fill="#171312" />
            <polygon points="32,15.5 40,23 48,15.5" fill="#C78A2B" />
            <polygon points="48,15.5 56,23 64,15.5" fill="#171312" />
            <polygon points="64,15.5 72,23 80,15.5" fill="#A8241C" />
            <rect x="7" y="17" width="2" height="2" fill="#FAF8F4" />
            <rect x="23" y="17" width="2" height="2" fill="#C78A2B" />
            <rect x="39" y="17" width="2" height="2" fill="#FAF8F4" />
            <rect x="55" y="17" width="2" height="2" fill="#C78A2B" />
            <rect x="71" y="17" width="2" height="2" fill="#FAF8F4" />
          </pattern>
        </defs>
        <rect width="100%" height="24" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Refined Pasapalli corner inlays tucked inside frosted iPhone glass cards.
 */
export function PasapalliCornerInlays() {
  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        className="absolute top-3 left-3 opacity-65"
      >
        <rect x="0" y="0" width="4.5" height="4.5" rx="1" fill="#A8241C" />
        <rect x="5.5" y="0" width="3.5" height="3.5" rx="0.8" fill="#C78A2B" />
        <rect x="0" y="5.5" width="3.5" height="3.5" rx="0.8" fill="#C78A2B" />
        <rect x="5.5" y="5.5" width="2.5" height="2.5" rx="0.5" fill="#171312" opacity="0.4" />
      </svg>

      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        className="absolute top-3 right-3 opacity-65"
      >
        <rect x="11.5" y="0" width="4.5" height="4.5" rx="1" fill="#A8241C" />
        <rect x="7" y="0" width="3.5" height="3.5" rx="0.8" fill="#C78A2B" />
        <rect x="12.5" y="5.5" width="3.5" height="3.5" rx="0.8" fill="#C78A2B" />
        <rect x="8" y="5.5" width="2.5" height="2.5" rx="0.5" fill="#171312" opacity="0.4" />
      </svg>
    </div>
  );
}

/**
 * Horizontal Pasapalli woven ribbon trim on flagship glass project cards.
 */
export function SambalpuriCardTrim() {
  const id = useId().replace(/:/g, "");
  const patternId = `card-trim-light-${id}`;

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
            <rect width="24" height="6" fill="#FAF8F4" />
            <rect x="0" y="0" width="6" height="3" fill="#A8241C" />
            <rect x="6" y="0" width="6" height="3" fill="#FFFFFF" />
            <rect x="12" y="0" width="6" height="3" fill="#C78A2B" />
            <rect x="18" y="0" width="6" height="3" fill="#171312" />
            <rect x="0" y="3" width="6" height="3" fill="#FFFFFF" />
            <rect x="6" y="3" width="6" height="3" fill="#A8241C" />
            <rect x="12" y="3" width="6" height="3" fill="#171312" />
            <rect x="18" y="3" width="6" height="3" fill="#C78A2B" />
          </pattern>
        </defs>
        <rect width="100%" height="6" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Structural Sambalpuri Section Divider with Shankha, Phula, and Chakra on White.
 */
export function SambalpuriDivider() {
  return (
    <div
      className="site-container flex items-center gap-3 sm:gap-4 select-none"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C78A2B]/40 to-[#A8241C]/45" />
      <svg width="132" height="22" viewBox="0 0 132 22" fill="none">
        {/* Left Shankha */}
        <path
          d="M10 11 C10 6.5 14 4 19 5.5 C23 6.8 24.5 11 21.5 14.5 C19 17 14 16 14 12.5 C14 10 16.5 9 18.5 10.5"
          stroke="#B57618"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polygon points="4,11 9,8.5 9,13.5" fill="#A8241C" />

        {/* Left Phula */}
        <polygon points="34,11 41,5 48,11 41,17" fill="#A8241C" />
        <rect x="39.5" y="9.5" width="3" height="3" fill="#FFFFFF" />

        {/* Center Chakra */}
        <circle cx="66" cy="11" r="8.5" stroke="#B57618" strokeWidth="1.3" />
        <polygon
          points="66,1.5 68.5,8.5 75.5,11 68.5,13.5 66,20.5 63.5,13.5 56.5,11 63.5,8.5"
          fill="#A8241C"
        />
        <circle cx="66" cy="11" r="2.6" fill="#FFFFFF" />
        <circle cx="66" cy="11" r="1.2" fill="#171312" />

        {/* Right Phula */}
        <polygon points="84,11 91,5 98,11 91,17" fill="#A8241C" />
        <rect x="89.5" y="9.5" width="3" height="3" fill="#FFFFFF" />

        {/* Right Shankha */}
        <path
          d="M122 11 C122 6.5 118 4 113 5.5 C109 6.8 107.5 11 110.5 14.5 C113 17 118 16 118 12.5 C118 10 115.5 9 113.5 10.5"
          stroke="#B57618"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polygon points="128,11 123,8.5 123,13.5" fill="#A8241C" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C78A2B]/40 to-[#A8241C]/45" />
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
      <polygon points="8,1 15,8 8,15 1,8" fill="#A8241C" />
      <polygon points="8,4 12,8 8,12 4,8" fill="#C78A2B" />
      <rect x="6.75" y="6.75" width="2.5" height="2.5" fill="#FFFFFF" />
    </svg>
  );
}
