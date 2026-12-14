const highlights = [
  { label: "Current Degree", value: "MCA (2025–2027) · Presidency Univ." },
  { label: "Core Languages", value: "Java · Python · JavaScript · SQL" },
  { label: "Engineering Span", value: "Full-Stack APIs · AI/ML · AWS/Linux" },
  { label: "Teaching & Honors", value: "Ex-Asst. Professor · 2 State Awards" },
];

export default function HeroStats() {
  return (
    <div className="bg-[#1a1614] border-t-2 border-[#b4691e] px-4 py-4 sm:px-8 lg:px-11 sm:py-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3.5 sm:gap-6">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="min-w-0 border-l-2 border-[#8c1d18] pl-2.5 sm:pl-3.5"
          >
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#d49b42]">
              {item.label}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#fbf8f1] leading-snug">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
