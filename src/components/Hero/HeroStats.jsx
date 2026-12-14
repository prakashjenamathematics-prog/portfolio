const highlights = [
  { label: "Current Degree", value: "MCA (2025–2027) · Presidency Univ." },
  { label: "Core Languages", value: "Java · Python · JavaScript · SQL" },
  { label: "Engineering Span", value: "Full-Stack APIs · AI/ML · AWS/Linux" },
  { label: "Teaching & Honors", value: "Ex-Asst. Professor · 2 State Awards" },
];

export default function HeroStats() {
  return (
    <div className="border-t border-white/85 bg-white/55 backdrop-blur-xl px-5 py-4 sm:px-8 lg:px-10 sm:py-5">
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="glass-pill min-w-0 rounded-2xl border-l-4 border-l-[#A8241C] px-3.5 py-2.5"
          >
            <p className="font-mono-tech text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-wider text-[#B57618]">
              {item.label}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#171312] leading-snug">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
