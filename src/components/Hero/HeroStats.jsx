const highlights = [
  { label: "Current Degree", value: "MCA · Presidency University" },
  { label: "Teaching Background", value: "Asst. Professor · KGITIM, Odisha" },
  { label: "Core Focus", value: "AWS IaaS · Linux · Python · Java" },
  { label: "State Recognition", value: "2 Odisha State-Level Awards" },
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
