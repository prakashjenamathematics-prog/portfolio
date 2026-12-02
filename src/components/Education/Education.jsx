const education = [
  {
    year: "2025 – Present",
    degree: "Master of Computer Applications (MCA)",
    institute: "Presidency University, Bengaluru, Karnataka",
  },
  {
    year: "2022 – 2024",
    degree: "Master of Science (M.Sc.) in Mathematics",
    institute: "Fakir Mohan University, Balasore, Odisha",
  },
  {
    year: "2019 – 2022",
    degree: "Bachelor of Science (B.Sc.) in Mathematics",
    institute: "Baba Bhairabananda Autonomous Mahavidyalaya, Odisha",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Education
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6e6359]">
              Graduate Mathematics and Computer Applications.
            </p>
          </div>

          <div className="md:col-span-8 divide-y divide-[#dfd6c5] border-t border-b border-[#dfd6c5]">
            {education.map((item) => (
              <div
                key={item.degree}
                className="py-5 grid sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
              >
                <p className="sm:col-span-4 text-xs font-semibold text-[#8c1d18]">
                  {item.year}
                </p>
                <div className="sm:col-span-8">
                  <h3 className="text-base font-bold text-[#1a1614]">
                    {item.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4a423b]">
                    {item.institute}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
