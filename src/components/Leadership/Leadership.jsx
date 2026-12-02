const honors = [
  {
    year: "2024 – 2025",
    title: "State Rajiv Gandhi Prativa Puraskar",
    detail:
      "State-level recognition in Odisha for academic achievement and community leadership.",
  },
  {
    year: "2023 – 2024",
    title: "State NSS Award",
    detail:
      "Awarded at the state level for National Service Scheme volunteer leadership and civic outreach.",
  },
  {
    year: "Competitions",
    title: "Hackathons & Campus Events",
    detail:
      "ThermalX Geospatial Hackathon, AI RUSH HOUR (Certificate of Appreciation), and 24-Hour RRC Hackathon.",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Honors
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6e6359]">
              State awards in Odisha and technical recognition.
            </p>
          </div>

          <div className="md:col-span-8 space-y-5">
            {honors.map((item) => (
              <div
                key={item.title}
                className="border-l-2 border-[#8c1d18] pl-5 py-1"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[#1a1614]">
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#b4691e]">
                    {item.year}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-6 text-[#4a423b]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
