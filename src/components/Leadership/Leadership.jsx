import {
  BandhaBullet,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";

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
    <section id="leadership" className="section-pad">
      <div className="site-container">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <BandhaBullet />
            <h2 className="fluid-h2 font-bold text-[#171312]">
              Honors &amp; Recognition
            </h2>
          </div>
          <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#3E3631]">
            Odisha state-level honors for leadership and academic merit
            alongside technical hackathon participation.
          </p>
        </div>

        <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {honors.map((item) => (
            <article
              key={item.title}
              className="glass-card p-5 sm:p-6 border-l-4 border-l-[#A8241C] flex flex-col overflow-hidden"
            >
              <PasapalliCornerInlays />
              <span className="mt-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#B57618]">
                {item.year}
              </span>
              <h3 className="mt-2 font-serif text-base sm:text-lg font-bold text-[#171312] leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#A8241C]">
                {item.issuer}
              </p>
              <p className="mt-2.5 flex-grow prose-justify text-xs sm:text-sm leading-6 text-[#3E3631]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
