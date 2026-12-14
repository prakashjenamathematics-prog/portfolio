import { motion } from "framer-motion";
import {
  BandhaBullet,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";

const focusAreas = [
  {
    area: "Full-Stack & Scalable REST APIs",
    accent: "#A8241C",
    detail:
      "Designing database-driven web and mobile applications in Python (Flask, FastAPI), JavaScript (React, Node.js), Java (JSP, Servlets, JDBC), Flutter, MySQL, and MongoDB Atlas with end-to-end debugging and clean architecture.",
  },
  {
    area: "Applied AI, GIS & Modern Delivery",
    accent: "#C78A2B",
    detail:
      "Building agricultural AI, Survey of India GIS, and multilingual RAG systems with TensorFlow, Keras, PyTorch/ONNX, OpenCV, and XGBoost—leveraging modern AI developer tools to accelerate testing and reliable delivery.",
  },
  {
    area: "Cloud Infrastructure & Linux",
    accent: "#4E6B52",
    detail:
      "Provisioning Multi-AZ AWS 2-tier VPC architectures with Terraform, isolating private RDS database tiers, configuring Ubuntu/Nginx/systemd services, and diagnosing networks using ss and curl.",
  },
  {
    area: "Mathematics & Mentorship",
    accent: "#1E293B",
    detail:
      "Backed by an M.Sc. in Mathematics and B.Tech. instruction in Probability and Stochastic Processes at KGITIM, Odisha—bringing clear technical communication and structured problem-solving to engineering teams.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Narrative Frosted Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="glass-card min-w-0 lg:col-span-5 p-6 sm:p-7 overflow-hidden"
          >
            <PasapalliCornerInlays />

            <div className="mt-1 flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#171312]">About Me</h2>
            </div>

            <p className="mt-4 prose-justify text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#3E3631]">
              Before joining the MCA (2025–2027) program at Presidency
              University, Bengaluru, I completed my M.Sc. in Mathematics at
              Fakir Mohan University and taught undergraduate B.Tech. students
              as an Assistant Professor at KGITIM, Odisha. Teaching Probability
              and Stochastic Processes strengthened my analytical discipline,
              written documentation, and team communication.
            </p>

            <p className="mt-3.5 prose-justify text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#3E3631]">
              Across my projects, I work comfortably on both application
              engineering and underlying infrastructure—building full-stack Java
              and Python REST platforms, geospatial and applied AI solutions,
              and Linux-hosted AWS cloud deployments with careful testing and
              verification.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 font-mono-tech text-[11px] font-semibold text-[#A8241C]">
              <span className="glass-pill rounded-xl px-2.5 py-1">
                M.Sc. Mathematics · FM Univ.
              </span>
              <span className="glass-pill rounded-xl px-2.5 py-1">
                Ex-Asst. Prof. · KGITIM
              </span>
              <span className="glass-pill rounded-xl px-2.5 py-1">
                MCA · Presidency Univ.
              </span>
            </div>
          </motion.div>

          {/* Right 4 Structured iPhone Glass Pillars */}
          <div className="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {focusAreas.map((item, idx) => (
              <motion.div
                key={item.area}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="glass-card p-5 sm:p-6 flex flex-col overflow-hidden"
                style={{ borderTop: `3px solid ${item.accent}` }}
              >
                <PasapalliCornerInlays />
                <h3 className="mt-1 font-serif text-base sm:text-[17px] font-bold text-[#171312]">
                  {item.area}
                </h3>
                <p className="mt-2.5 prose-justify text-xs sm:text-sm leading-6 text-[#3E3631]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
