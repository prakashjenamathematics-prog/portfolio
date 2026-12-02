import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const honors = [
  {
    year: "2024 – 2025",
    title: "State Rajiv Gandhi Prativa Puraskar",
    issuer: "State-Level Award · Odisha",
    detail:
      "Honored at the state level in Odisha in recognition of sustained academic distinction, civic leadership, and youth excellence.",
  },
  {
    year: "2023 – 2024",
    title: "State NSS Award",
    issuer: "National Service Scheme · Odisha",
    detail:
      "Recognized by the state for impactful National Service Scheme volunteer leadership, social responsibility, and community coordination.",
  },
  {
    year: "Hackathons",
    title: "Technical Competitions & Certificates",
    issuer: "ThermalX · AI RUSH HOUR · 24-Hr RRC",
    detail:
      "Built geospatial data pipelines for the ThermalX Hackathon, earned a Certificate of Appreciation at AI RUSH HOUR, and completed the 24-Hour RRC Hackathon.",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <BandhaBullet />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Honors &amp; Recognition
            </h2>
          </div>
          <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
            Odisha state-level honors for leadership and academic merit
            alongside technical hackathon participation.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {honors.map((item) => (
            <article
              key={item.title}
              className="loom-card p-6 border-l-4 border-l-[#8c1d18] flex flex-col"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-[#b4691e]">
                {item.year}
              </span>
              <h3 className="mt-2 text-base sm:text-lg font-bold text-[#1a1614] leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#8c1d18]">
                {item.issuer}
              </p>
              <p className="mt-3 flex-grow prose-justify text-sm leading-6 text-[#4a423b]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
