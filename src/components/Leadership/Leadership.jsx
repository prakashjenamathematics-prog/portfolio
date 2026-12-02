import { FaTrophy, FaAward, FaUsers, FaCertificate } from "react-icons/fa";

const recognitions = [
  {
    icon: <FaTrophy />,
    year: "2024 – 2025",
    title: "State Rajiv Gandhi Prativa Puraskar",
    subtitle: "Government of Odisha State Honor",
    description:
      "Awarded at the state level for academic excellence, community contribution, and youth leadership.",
  },
  {
    icon: <FaAward />,
    year: "2023 – 2024",
    title: "State NSS Best Volunteer Award",
    subtitle: "National Service Scheme, Odisha",
    description:
      "Recognized for sustained community outreach, district-level coordination, and civic service initiatives.",
  },
  {
    icon: <FaUsers />,
    year: "2025 – Present",
    title: "GenAI Club — Coordinator & Marketing Head",
    subtitle: "Presidency University, Bengaluru",
    description:
      "Planning and promoting Generative AI workshops, technical hackathons, and student collaboration events.",
  },
  {
    icon: <FaCertificate />,
    year: "Hackathons & Events",
    title: "Certifications & Competitions",
    subtitle: "AI RUSH HOUR · RRC 24-Hour · ThermalX",
    description:
      "Earned Certificate of Appreciation at AI RUSH HOUR, completed the 24-Hour RRC Hackathon, and built GIS layers for ThermalX.",
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">
            Awards &amp; Leadership
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Recognition &amp; Campus Impact
          </h2>
          <p className="mt-3 text-base text-slate-600">
            State-level honors, university club leadership, and technical
            hackathon participation.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-5">
          {recognitions.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-700">
                  {item.icon}
                </div>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {item.year}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-blue-700">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
