const highlights = [
  { label: "Current Degree", value: "MCA (2025–2027) · Presidency Univ." },
  { label: "Core Languages", value: "Java · Python · JavaScript · SQL" },
  { label: "Engineering Span", value: "Full-Stack APIs · AI/ML · AWS/Linux" },
  { label: "Teaching & Honors", value: "Ex-Asst. Professor · 2 State Awards" },
];

export default function HeroStats() {
  return (
    <div className="bg-[#141118] border-t border-[#E2A03F]/30 px-5 py-4 sm:px-8 lg:px-10 sm:py-5">
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4 sm:gap-6">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="min-w-0 border-l-2 border-[#C83E2B] pl-3"
          >
            <p className="font-mono-tech text-[10px] sm:text-[10.5px] font-medium uppercase tracking-wider text-[#E2A03F]">
              {item.label}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#F4EFE6] leading-snug">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
