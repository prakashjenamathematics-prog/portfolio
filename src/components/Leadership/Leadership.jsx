import { FaTrophy, FaAward, FaCertificate } from "react-icons/fa";

const honors = [
  {
    icon: <FaTrophy />,
    year: "2024 – 2025",
    title: "State Rajiv Gandhi Prativa Puraskar",
    issuer: "State-Level Recognition · Odisha",
    description:
      "Honored at the state level for academic distinction, community leadership, and youth excellence.",
  },
  {
    icon: <FaAward />,
    year: "2023 – 2024",
    title: "State NSS Award",
    issuer: "National Service Scheme · Odisha",
    description:
      "Recognized for sustained community service, district-level volunteer coordination, and civic impact.",
  },
  {
    icon: <FaCertificate />,
    year: "Hackathons & Campus",
    title: "Technical Events & Competitions",
    issuer: "ThermalX · AI RUSH HOUR · 24-Hr RRC",
    description:
      "Built geospatial pipelines for ThermalX, earned Certificate of Appreciation at AI RUSH HOUR, and completed the 24-Hour RRC Hackathon.",
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="py-20 bg-[#f6f5f0] border-b border-[#e2dfd6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
            06 / Achievements
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Honors &amp; Recognition
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            State-level awards in Odisha alongside competitive engineering
            hackathons.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {honors.map((item) => (
            <div key={item.title} className="editorial-card p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0fdf4] text-[#14532d]">
                  {item.icon}
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-500">
                  {item.year}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900 leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#14532d]">
                {item.issuer}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
