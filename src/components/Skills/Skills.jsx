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
    accent: "#C83E2B",
    summary:
      "Primary backend, scripting, and query languages used across web applications, APIs, and machine learning pipelines.",
    items: ["Java", "Python", "JavaScript", "SQL", "C", "Dart"],
  },
  {
    category: "Web, Mobile & REST APIs",
    shortLabel: "Web & APIs",
    accent: "#E2A03F",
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
    accent: "#7C9070",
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
    accent: "#E2A03F",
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
    accent: "#C83E2B",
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
    <section id="skills" className="section-pad loom-band">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="min-w-0 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#F4EFE6]">
                Technical Skills
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#C5BEB2]">
              Spanning full-stack Java and Python development, relational and
              NoSQL databases, applied AI/ML, cloud infrastructure, and verified
              AI-assisted engineering workflows.
            </p>
          </div>

          {/* Seamless Loom Matrix <-> 3D Woven Lattice Toggle */}
          <div
            role="group"
            aria-label="Technical skills display mode"
            className="inline-flex flex-wrap rounded-lg border border-[#E2A03F]/30 bg-[#100E12] p-1 gap-1 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              aria-pressed={viewMode === "matrix"}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "matrix"
                  ? "bg-[#C83E2B] text-[#F4EFE6]"
                  : "text-[#C5BEB2] hover:text-[#F4EFE6]"
              }`}
            >
              <FaThLarge className="text-[11px]" />
              Loom Matrix View
            </button>

            <button
              type="button"
              onClick={() => setViewMode("lattice")}
              aria-pressed={viewMode === "lattice"}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "lattice"
                  ? "bg-[#C83E2B] text-[#F4EFE6]"
                  : "text-[#C5BEB2] hover:text-[#F4EFE6]"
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
                className="loom-card p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
                style={{ borderTop: `3px solid ${group.accent}` }}
              >
                <PasapalliCornerInlays />
                <div>
                  <h3 className="mt-1 font-serif text-base sm:text-[17px] font-bold text-[#F4EFE6] pb-2.5 border-b border-[#E2A03F]/20">
                    {group.category}
                  </h3>
                  <p className="mt-2.5 prose-justify text-xs sm:text-sm leading-6 text-[#C5BEB2]">
                    {group.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-[#E2A03F]/20 bg-[#100E12] px-2.5 py-1 font-mono-tech text-[11px] text-[#F4EFE6]"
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
                  <div className="flex h-[420px] items-center justify-center rounded-xl border border-[#E2A03F]/30 bg-[#141118]">
                    <p className="font-mono-tech text-xs uppercase tracking-wider text-[#E2A03F]">
                      Weaving 3D Skill Lattice…
                    </p>
                  </div>
                }
              >
                <SkillLattice3D skillGroups={skillGroups} />
              </Suspense>
            ) : (
              <div className="loom-card p-6 sm:p-8 text-center">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[#E2A03F]">
                  Lite Mode Active
                </p>
                <p className="mt-2 mx-auto max-w-md text-sm leading-6 text-[#C5BEB2]">
                  The interactive 3D Woven Skill Lattice is paused while Lite
                  mode is enabled to conserve battery and GPU memory.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  {webglSupported && (
                    <button
                      type="button"
                      onClick={toggle3D}
                      className="min-h-[40px] rounded-md bg-[#C83E2B] px-4 py-2 text-xs font-semibold text-[#F4EFE6] hover:bg-[#B23322]"
                    >
                      Enable 3D Interactive Mode
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setViewMode("matrix")}
                    className="min-h-[40px] rounded-md border border-[#E2A03F]/35 bg-[#100E12] px-4 py-2 text-xs font-semibold text-[#F4EFE6] hover:border-[#E2A03F]"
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
