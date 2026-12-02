import { FaGraduationCap, FaUniversity } from "react-icons/fa";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Presidency University, Bengaluru · School of Information Science",
    location: "Bengaluru, Karnataka",
    year: "2025 – Present",
    description:
      "Focusing on Software Engineering, Full-Stack Development, Cloud Architecture, and Artificial Intelligence.",
    icon: <FaGraduationCap />,
  },
  {
    degree: "Master of Science (M.Sc.) in Mathematics",
    institute: "Fakir Mohan University, Balasore",
    location: "Odisha, India",
    year: "2022 – 2024",
    description:
      "Postgraduate training in pure and applied mathematics, probability, linear algebra, and analytical modeling.",
    icon: <FaUniversity />,
  },
  {
    degree: "Bachelor of Science (B.Sc.) in Mathematics",
    institute: "Baba Bhairabananda Autonomous Mahavidyalaya",
    location: "Odisha, India",
    year: "2019 – 2022",
    description:
      "Undergraduate specialization in mathematics, numerical methods, and quantitative problem solving.",
    icon: <FaUniversity />,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">Education</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Academic Background
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Transitioning from graduate Mathematics to Computer Applications and
            intelligent software engineering.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {education.map((item) => (
            <div
              key={item.degree}
              className="flex flex-col sm:flex-row gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-xl text-white">
                {item.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.degree}
                  </h3>
                  <span className="rounded-md bg-white border border-slate-200 px-3 py-1 text-xs font-semibold text-blue-700">
                    {item.year}
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-slate-700">
                  {item.institute}
                </p>
                <p className="mt-2 text-sm text-slate-600 leading-6">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
