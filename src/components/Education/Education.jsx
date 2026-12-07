import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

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
    <section id="education" className="py-16 sm:py-20 loom-band">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <BandhaBullet />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Education
            </h2>
          </div>
          <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
            Academic progression from undergraduate and postgraduate Mathematics
            in Odisha to Computer Applications (2027 batch) in Bengaluru.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {education.map((item) => (
            <article
              key={item.degree}
              className="loom-card p-6 flex flex-col border-t-[3px] border-t-[#1a1614]"
            >
              <span className="self-start rounded-sm bg-[#f3ede0] border border-[#dfd6c5] px-2.5 py-0.5 text-xs font-semibold text-[#8c1d18]">
                {item.year}
              </span>
              <h3 className="mt-3.5 text-base sm:text-lg font-bold text-[#1a1614] leading-snug">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#6e6359]">
                {item.institute}
              </p>
              <p className="mt-3 flex-grow prose-justify text-sm leading-6 text-[#4a423b]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
