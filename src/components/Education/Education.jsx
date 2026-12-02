const education = [
  {
    year: "2025 – Present",
    degree: "Master of Computer Applications (MCA)",
    institute: "Presidency University, Bengaluru, Karnataka",
    focus:
      "Cloud Infrastructure, Operating Systems, Computer Networks, Full-Stack Engineering & Applied AI.",
  },
  {
    year: "2022 – 2024",
    degree: "Master of Science (M.Sc.) in Mathematics",
    institute: "Fakir Mohan University, Balasore, Odisha",
    focus:
      "Advanced Probability, Stochastic Processes, Linear Algebra, and Mathematical Analysis.",
  },
  {
    year: "2019 – 2022",
    degree: "Bachelor of Science (B.Sc.) in Mathematics",
    institute: "Baba Bhairabananda Autonomous Mahavidyalaya, Odisha",
    focus:
      "Core Mathematics, Numerical Methods, and Quantitative Problem Solving.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 bg-white border-b border-[#e2dfd6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
            05 / Education
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Academic Track
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Postgraduate Mathematics foundation progressing into Computer
            Applications and cloud systems engineering.
          </p>
        </div>

        {/* Clean Editorial Hairline Rows */}
        <div className="mt-10 divide-y divide-[#e5e2da] rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] overflow-hidden">
          {education.map((item) => (
            <div
              key={item.degree}
              className="grid md:grid-cols-12 gap-3 md:gap-6 p-6 sm:p-7 bg-white transition-colors hover:bg-[#faf9f5]"
            >
              <div className="md:col-span-3">
                <span className="inline-block rounded-md border border-[#e5e2da] bg-[#f6f5f0] px-3 py-1 font-mono text-xs font-semibold text-[#14532d]">
                  {item.year}
                </span>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.institute}
                </p>
                <p className="mt-2 text-sm text-slate-600 leading-6">
                  {item.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
