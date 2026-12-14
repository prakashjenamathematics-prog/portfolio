import {
  BandhaBullet,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";

const education = [
  {
    year: "2025 – 2027",
    degree: "Master of Computer Applications (MCA)",
    institute: "Presidency University, Bengaluru, Karnataka",
    summary:
      "Focusing on Java and Python backend engineering, full-stack web and mobile applications, applied AI/ML, and cloud infrastructure.",
  },
  {
    year: "2022 – 2024",
    degree: "Master of Science (M.Sc.) in Mathematics",
    institute: "Fakir Mohan University, Balasore, Odisha",
    summary:
      "Postgraduate specialization in Probability, Stochastic Processes, Linear Algebra, and mathematical problem-solving.",
  },
  {
    year: "2019 – 2022",
    degree: "Bachelor of Science (B.Sc.) in Mathematics",
    institute: "Baba Bhairabananda Autonomous Mahavidyalaya, Odisha",
    summary:
      "Built a disciplined quantitative foundation across pure mathematics, numerical methods, and logical reasoning.",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-pad loom-band">
      <div className="site-container">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <BandhaBullet />
            <h2 className="fluid-h2 font-bold text-[#F4EFE6]">Education</h2>
          </div>
          <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#C5BEB2]">
            Academic progression from undergraduate and postgraduate Mathematics
            in Odisha to Computer Applications (2027 batch) in Bengaluru.
          </p>
        </div>

        <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {education.map((item) => (
            <article
              key={item.degree}
              className="loom-card p-5 sm:p-6 flex flex-col border-t-[3px] border-t-[#E2A03F] overflow-hidden"
            >
              <PasapalliCornerInlays />
              <span className="mt-1 self-start rounded border border-[#E2A03F]/30 bg-[#100E12] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#E2A03F]">
                {item.year}
              </span>
              <h3 className="mt-3.5 font-serif text-base sm:text-lg font-bold text-[#F4EFE6] leading-snug">
                {item.degree}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#B85D3B]">
                {item.institute}
              </p>
              <p className="mt-2.5 flex-grow prose-justify text-xs sm:text-sm leading-6 text-[#C5BEB2]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
