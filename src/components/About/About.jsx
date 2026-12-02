import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const focusAreas = [
  {
    area: "Cloud Infrastructure & Linux",
    detail:
      "Designing Multi-AZ AWS VPC architectures using Terraform, isolating private database tiers, configuring Nginx and systemd on Ubuntu, and verifying live services with ss, curl, and logs.",
  },
  {
    area: "Backend APIs & Databases",
    detail:
      "Developing structured REST services in Python (Flask, FastAPI) and Java, modeling normalized relational schemas in MySQL, and integrating MongoDB for geospatial and campus platforms.",
  },
  {
    area: "Applied AI & Regional GIS",
    detail:
      "Building practical systems for Odisha and Indian languages—including village-level agricultural GIS with XGBoost and dual-CNN diagnosis as well as multilingual Odia document retrieval.",
  },
  {
    area: "Mathematics & Mentorship",
    detail:
      "Backed by an M.Sc. in Mathematics and B.Tech. instruction in Probability and Stochastic Processes, turning complex quantitative systems into clear documentation and reliable code.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
                About Me
              </h2>
            </div>

            <p className="mt-4 prose-justify text-[15px] leading-7 text-[#3f3832]">
              Before beginning my MCA at Presidency University in Bengaluru, I
              completed an M.Sc. in Mathematics at Fakir Mohan University and
              served as an Assistant Professor of Mathematics at KGITIM, Odisha.
              Teaching engineering undergraduates taught me how to dissect
              complex concepts, verify assumptions rigorously, and communicate
              technical ideas with clarity.
            </p>

            <p className="mt-4 prose-justify text-[15px] leading-7 text-[#4a423b]">
              Today I bring that same analytical discipline to cloud
              infrastructure, Linux administration, backend engineering, and
              applied machine learning—building dependable software rooted in
              clean architecture and real-world utility.
            </p>
          </div>

          {/* Right 2x2 Tactile Handloom Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {focusAreas.map((item) => (
              <div
                key={item.area}
                className="loom-card p-5 border-t-[3px] border-t-[#8c1d18] flex flex-col"
              >
                <h3 className="text-base font-bold text-[#1a1614]">
                  {item.area}
                </h3>
                <p className="mt-2.5 prose-justify text-sm leading-6 text-[#4a423b]">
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
