import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const skillGroups = [
  {
    category: "Cloud Infrastructure & IaaS",
    summary:
      "Provisioning isolated multi-tier AWS and Azure environments with least-privilege access, load balancing, and Infrastructure as Code.",
    items: [
      "AWS EC2 & Azure VMs",
      "VPC / VNet & Subnets",
      "Security Groups / NSGs",
      "IAM Roles",
      "Object Storage (S3)",
      "Load Balancing (ALB)",
      "Auto Scaling",
      "Terraform",
      "Docker",
    ],
  },
  {
    category: "OS & System Administration",
    summary:
      "Deploying and diagnosing Linux web tiers, systemd services, reverse proxies, and Windows Server directory fundamentals.",
    items: [
      "Linux CLI & Permissions",
      "systemd Services",
      "Network Diagnostics (ss, curl)",
      "Nginx",
      "Gunicorn",
      "Bash Scripting",
      "Windows Server (AD, GPO)",
      "PowerShell",
    ],
  },
  {
    category: "Networking & Core CS",
    summary:
      "Foundational protocol understanding paired with structured algorithmic design and relational modeling.",
    items: [
      "TCP/IP & Subnetting",
      "DNS & HTTP / HTTPS",
      "Operating Systems",
      "DBMS",
      "Data Structures & Algorithms",
      "OOP",
    ],
  },
  {
    category: "Programming & Databases",
    summary:
      "Writing clean server-side services and managing relational and document-oriented persistence layers.",
    items: [
      "Python",
      "Java",
      "SQL",
      "JavaScript",
      "C",
      "Dart",
      "MySQL 8.0",
      "MongoDB",
      "SQLite",
    ],
  },
  {
    category: "Web, GIS & AI Frameworks",
    summary:
      "Full-stack application delivery, interactive geospatial mapping, and deep learning / retrieval workflows.",
    items: [
      "REST APIs",
      "Flask & FastAPI",
      "React & Vite",
      "Node.js & Express",
      "Flutter",
      "Leaflet & GeoJSON",
      "TensorFlow / Keras / PyTorch",
      "OpenCV & YOLOv11",
      "XGBoost & FAISS",
      "Git & GitHub",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 loom-band">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <BandhaBullet />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Technical Skills
            </h2>
          </div>
          <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
            Organized across cloud infrastructure, Linux administration,
            networking, core programming, databases, and full-stack AI tools.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="loom-card p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-[#1a1614] pb-2.5 border-b border-[#ece5d7]">
                  {group.category}
                </h3>
                <p className="mt-3 prose-justify text-xs sm:text-sm leading-6 text-[#5a5047]">
                  {group.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-[#e5dccb] bg-[#fbf8f1] px-2.5 py-1 text-xs font-medium text-[#1a1614]"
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
