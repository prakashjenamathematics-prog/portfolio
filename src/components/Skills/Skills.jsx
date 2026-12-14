import { lazy, Suspense, useState } from "react";
import { FaCube, FaThLarge } from "react-icons/fa";
import {
  BandhaBullet,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";
import { useThreeD } from "../../context/useThreeD";

const SkillLattice3D = lazy(() => import("../ThreeD/SkillLattice3D"));

const skillGroups = [
  {
    category: "Programming Languages",
    shortLabel: "Languages",
    accent: "#A8241C",
    summary:
      "Primary backend, scripting, and query languages used across web applications, APIs, and machine learning pipelines.",
    items: ["Java", "Python", "JavaScript", "SQL", "C", "Dart"],
  },
  {
    category: "Web, Mobile & REST APIs",
    shortLabel: "Web & APIs",
    accent: "#C78A2B",
    summary:
      "Designing responsive frontends, structured REST APIs, and cross-platform web and Android client-server applications.",
    items: [
      "HTML5 & CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "React & Vite",
      "Flask & FastAPI",
      "Node.js & Express",
      "JSP & Servlets",
      "Flutter",
      "REST APIs",
    ],
  },
  {
    category: "Databases & Core CS",
    shortLabel: "Databases & CS",
    accent: "#B85D3B",
    summary:
      "Relational and document persistence backed by strong foundations in algorithms, systems, and network protocols.",
    items: [
      "MySQL",
      "MongoDB",
      "SQLite",
      "JDBC",
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    category: "AI, ML & Geospatial Libraries",
    shortLabel: "AI & GIS",
    accent: "#4E6B52",
    summary:
      "Applied deep learning, computer vision, tabular modeling, hybrid RAG retrieval, and interactive GIS mapping.",
    items: [
      "TensorFlow",
      "Keras",
      "PyTorch",
      "OpenCV",
      "YOLOv11",
      "NumPy",
      "Pandas",
      "XGBoost",
      "FAISS",
      "Leaflet & GeoJSON",
    ],
  },
  {
    category: "Cloud Infrastructure & Linux",
    shortLabel: "Cloud & Linux",
    accent: "#1E293B",
    summary:
      "Provisioning isolated multi-tier AWS and Azure environments, Linux web tiers, reverse proxies, and diagnostic workflows.",
    items: [
      "AWS / Azure Fundamentals",
      "VPC, Subnets & ALB",
      "IAM & Security Groups",
      "RDS & S3",
      "Terraform",
      "Docker",
      "Linux CLI & systemd",
      "Nginx & Gunicorn",
      "Bash & PowerShell",
    ],
  },
  {
    category: "Developer & AI-Assisted Tools",
    shortLabel: "Dev & AI Tools",
    accent: "#A8241C",
    summary:
      "Version control, web containers, and disciplined AI-assisted coding, testing, documentation, and output verification.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Apache Tomcat",
      "ChatGPT",
      "Claude",
      "GitHub Copilot",
      "Gemini",
    ],
  },
];

export default function Skills() {
  const [viewMode, setViewMode] = useState("matrix");
  const { is3DEnabled, webglSupported, toggle3D } = useThreeD();

  return (
    <section id="skills" className="section-pad glass-band">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="min-w-0 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#171312]">
                Technical Skills
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#3E3631]">
              Spanning full-stack Java and Python development, relational and
              NoSQL databases, applied AI/ML, cloud infrastructure, and verified
              AI-assisted engineering workflows.
            </p>
          </div>

          {/* iPhone Segmented Toggle: Loom Matrix <-> 3D Woven Lattice */}
          <div
            role="group"
            aria-label="Technical skills display mode"
            className="glass-pill inline-flex flex-wrap rounded-2xl p-1.5 gap-1 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              aria-pressed={viewMode === "matrix"}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                viewMode === "matrix"
                  ? "bg-[#A8241C] text-white shadow-xs"
                  : "text-[#3E3631] hover:bg-white/80 hover:text-[#171312]"
              }`}
            >
              <FaThLarge className="text-[11px]" />
              Loom Matrix View
            </button>

            <button
              type="button"
              onClick={() => setViewMode("lattice")}
              aria-pressed={viewMode === "lattice"}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                viewMode === "lattice"
                  ? "bg-[#A8241C] text-white shadow-xs"
                  : "text-[#3E3631] hover:bg-white/80 hover:text-[#171312]"
              }`}
            >
              <FaCube className="text-[11px]" />
              3D Woven Lattice View
            </button>
          </div>
        </div>

        {viewMode === "matrix" ? (
          <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="glass-card p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
                style={{ borderTop: `3px solid ${group.accent}` }}
              >
                <PasapalliCornerInlays />
                <div>
                  <h3 className="mt-1 font-serif text-base sm:text-[17px] font-bold text-[#171312] pb-2.5 border-b border-[#C78A2B]/20">
                    {group.category}
                  </h3>
                  <p className="mt-2.5 prose-justify text-xs sm:text-sm leading-6 text-[#3E3631]">
                    {group.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="glass-pill rounded-xl px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#171312]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-7 sm:mt-8">
            {is3DEnabled ? (
              <Suspense
                fallback={
                  <div className="glass-card flex h-[420px] items-center justify-center">
                    <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#A8241C]">
                      Weaving 3D Skill Lattice…
                    </p>
                  </div>
                }
              >
                <SkillLattice3D skillGroups={skillGroups} />
              </Suspense>
            ) : (
              <div className="glass-card p-6 sm:p-8 text-center">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#A8241C]">
                  Lite Mode Active
                </p>
                <p className="mt-2 mx-auto max-w-md text-sm leading-6 text-[#3E3631]">
                  The interactive 3D Woven Skill Lattice is paused while Lite
                  mode is enabled to conserve battery and GPU memory.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  {webglSupported && (
                    <button
                      type="button"
                      onClick={toggle3D}
                      className="min-h-[40px] rounded-xl bg-[#A8241C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8E1D17]"
                    >
                      Enable 3D Interactive Mode
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setViewMode("matrix")}
                    className="glass-pill min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold text-[#171312]"
                  >
                    Return to Loom Matrix View
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
