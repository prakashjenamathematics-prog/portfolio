import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const skillGroups = [
  {
    category: "Programming Languages",
    summary:
      "Primary backend, scripting, and query languages used across web applications, APIs, and machine learning pipelines.",
    items: ["Java", "Python", "JavaScript", "SQL", "C", "Dart"],
  },
  {
    category: "Web, Mobile & REST APIs",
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
  return (
    <section id="skills" className="section-pad loom-band">
      <div className="site-container">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <BandhaBullet />
            <h2 className="fluid-h2 font-bold text-[#1a1614]">
              Technical Skills
            </h2>
          </div>
          <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
            Spanning full-stack Java and Python development, relational and
            NoSQL databases, applied AI/ML, cloud infrastructure, and verified
            AI-assisted engineering workflows.
          </p>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="loom-card p-4 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[15px] sm:text-base font-bold text-[#1a1614] pb-2 border-b border-[#ece5d7]">
                  {group.category}
                </h3>
                <p className="mt-2.5 prose-justify text-xs sm:text-sm leading-6 text-[#5a5047]">
                  {group.summary}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-[#e5dccb] bg-[#fbf8f1] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-medium text-[#1a1614]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
