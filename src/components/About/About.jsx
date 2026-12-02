const focusLines = [
  {
    area: "Cloud & Linux",
    detail:
      "Designing AWS 2-tier VPC topologies with Terraform, isolating private subnets, configuring Nginx and systemd on Ubuntu, and diagnosing ports with ss and curl.",
  },
  {
    area: "Backend & Data",
    detail:
      "Writing REST APIs in Python (Flask, FastAPI) and Java, modeling normalized relational schemas in MySQL, and integrating MongoDB for event and campus systems.",
  },
  {
    area: "Applied AI & GIS",
    detail:
      "Building practical regional tools—from Odisha village-level GIS and crop-yield estimation to multilingual Odia/Indian-language document retrieval.",
  },
  {
    area: "Mathematics & Teaching",
    detail:
      "M.Sc. in Mathematics and former B.Tech. Assistant Professor (Probability & Stochastic Processes), bringing clarity to architecture docs and team collaboration.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              About
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6e6359]">
              A brief background on how Mathematics and teaching led me into
              cloud systems and software engineering.
            </p>
          </div>

          <div className="md:col-span-8">
            <p className="text-[15.5px] leading-7 text-[#3f3832]">
              Before joining the MCA program at Presidency University,
              Bengaluru, I completed my M.Sc. in Mathematics at Fakir Mohan
              University and taught undergraduate B.Tech. students at KGITIM,
              Odisha. Teaching Probability and Stochastic Processes trained me
              to break complex systems down step by step and document how every
              piece behaves.
            </p>

            <dl className="mt-8 divide-y divide-[#dfd6c5] border-t border-b border-[#dfd6c5]">
              {focusLines.map((item) => (
                <div
                  key={item.area}
                  className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-sm font-bold text-[#8c1d18]">
                    {item.area}
                  </dt>
                  <dd className="sm:col-span-8 text-sm leading-6 text-[#4a423b]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
