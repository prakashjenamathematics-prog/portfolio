import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const focusAreas = [
  {
    area: "Full-Stack & REST APIs",
    detail:
      "Designing database-driven web and mobile applications in Java (JSP, Servlets, JDBC), Python (Flask, FastAPI), React, Node.js, Flutter, MySQL, and MongoDB with clean modular architecture.",
  },
  {
    area: "Applied AI, GIS & Modern Workflow",
    detail:
      "Building agricultural AI, geospatial mapping, and multilingual RAG systems with TensorFlow, Keras, PyTorch, OpenCV, and XGBoost—paired with verified AI-assisted engineering using ChatGPT, Claude, Copilot, and Gemini.",
  },
  {
    area: "Cloud Infrastructure & Linux",
    detail:
      "Provisioning Multi-AZ AWS 2-tier VPC architectures with Terraform, isolating private RDS database tiers, configuring Ubuntu/Nginx/systemd services, and diagnosing networks using ss and curl.",
  },
  {
    area: "Mathematics & Mentorship",
    detail:
      "Backed by an M.Sc. in Mathematics and B.Tech. instruction in Probability and Stochastic Processes at KGITIM, Odisha—bringing clear technical communication and structured problem-solving to engineering teams.",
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
              Before joining the MCA (2025–2027) program at Presidency
              University, Bengaluru, I completed my M.Sc. in Mathematics at
              Fakir Mohan University and taught undergraduate B.Tech. students
              as an Assistant Professor at KGITIM, Odisha. Teaching Probability
              and Stochastic Processes strengthened my analytical discipline,
              written documentation, and team communication.
            </p>

            <p className="mt-4 prose-justify text-[15px] leading-7 text-[#4a423b]">
              Across my projects, I work comfortably on both application
              engineering and underlying infrastructure—building full-stack Java
              and Python REST platforms, geospatial and applied AI solutions,
              and Linux-hosted AWS cloud deployments with careful testing and
              verification.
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
