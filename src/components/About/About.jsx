import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const focusAreas = [
  {
    area: "Full-Stack & Scalable REST APIs",
    detail:
      "Designing database-driven web and mobile applications in Python (Flask, FastAPI), JavaScript (React, Node.js), Java (JSP, Servlets, JDBC), Flutter, MySQL, and MongoDB Atlas with end-to-end debugging and clean architecture.",
  },
  {
    area: "Applied AI, GIS & Modern Delivery",
    detail:
      "Building agricultural AI, Survey of India GIS, and multilingual RAG systems with TensorFlow, Keras, PyTorch/ONNX, OpenCV, and XGBoost—leveraging modern AI developer tools to accelerate testing and reliable delivery.",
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
    <section id="about" className="section-pad">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Left Intro Column */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#1a1614]">About Me</h2>
            </div>

            <p className="mt-4 prose-justify text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#3f3832]">
              Before joining the MCA (2025–2027) program at Presidency
              University, Bengaluru, I completed my M.Sc. in Mathematics at
              Fakir Mohan University and taught undergraduate B.Tech. students
              as an Assistant Professor at KGITIM, Odisha. Teaching Probability
              and Stochastic Processes strengthened my analytical discipline,
              written documentation, and team communication.
            </p>

            <p className="mt-3.5 prose-justify text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#4a423b]">
              Across my projects, I work comfortably on both application
              engineering and underlying infrastructure—building full-stack Java
              and Python REST platforms, geospatial and applied AI solutions,
              and Linux-hosted AWS cloud deployments with careful testing and
              verification.
            </p>
          </div>

          {/* Right 2x2 Tactile Handloom Cards */}
          <div className="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusAreas.map((item) => (
              <div
                key={item.area}
                className="loom-card p-4 sm:p-5 border-t-[3px] border-t-[#8c1d18] flex flex-col"
              >
                <h3 className="text-[15px] sm:text-base font-bold text-[#1a1614]">
                  {item.area}
                </h3>
                <p className="mt-2 prose-justify text-xs sm:text-sm leading-6 text-[#4a423b]">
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
