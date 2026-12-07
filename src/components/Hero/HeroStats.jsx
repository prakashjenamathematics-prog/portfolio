const highlights = [
  { label: "Current Degree", value: "MCA (2025–2027) · Presidency Univ." },
  { label: "Core Languages", value: "Java · Python · JavaScript · SQL" },
  { label: "Engineering Span", value: "Full-Stack APIs · AI/ML · AWS/Linux" },
  { label: "Teaching & Honors", value: "Ex-Asst. Professor · 2 State Awards" },
];

export default function HeroStats() {
  return (
    <div className="bg-[#1a1614] border-t-2 border-[#b4691e] px-6 sm:px-10 lg:px-12 py-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="border-l-2 border-[#8c1d18] pl-3.5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#d49b42]">
              {item.label}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#fbf8f1]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
