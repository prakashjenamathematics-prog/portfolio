import { useState } from "react";
import {
  FaCloud,
  FaTerminal,
  FaNetworkWired,
  FaDatabase,
  FaLayerGroup,
} from "react-icons/fa";

const skillDomains = [
  {
    id: "cloud",
    label: "Cloud & IaaS",
    title: "Cloud Infrastructure & IaaS",
    icon: <FaCloud />,
    summary: "AWS and Azure networking, compute isolation, and IaC automation.",
    items: [
      "AWS EC2 & Azure VMs",
      "VPC / VNet & Subnets",
      "Security Groups & NSGs",
      "IAM Least-Privilege",
      "S3 Object Storage",
      "Application Load Balancer",
      "Auto Scaling Groups",
      "Terraform",
      "Docker",
    ],
  },
  {
    id: "os",
    label: "OS & Linux",
    title: "OS & System Administration",
    icon: <FaTerminal />,
    summary: "Linux server operations, diagnostics, and Windows basics.",
    items: [
      "Linux CLI & File Permissions",
      "systemd Services",
      "Process & Network Diagnostics (ss, curl)",
      "Nginx Reverse Proxy",
      "Gunicorn WSGI",
      "Bash Scripting",
      "Windows Server (AD, GPO)",
      "PowerShell",
    ],
  },
  {
    id: "networking",
    label: "Networking & CS",
    title: "Networking & Core Computer Science",
    icon: <FaNetworkWired />,
    summary: "Protocol foundations and algorithmic rigor.",
    items: [
      "TCP/IP & Subnetting",
      "DNS & HTTP / HTTPS",
      "Operating Systems",
      "DBMS & 3NF Modeling",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
    ],
  },
  {
    id: "programming",
    label: "Languages & DB",
    title: "Programming & Databases",
    icon: <FaDatabase />,
    summary: "Backend languages and relational/document persistence.",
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
    id: "web-ai",
    label: "Web, GIS & AI",
    title: "Web Frameworks, GIS & Applied AI",
    icon: <FaLayerGroup />,
    summary: "Full-stack interfaces, geospatial mapping, and ML pipelines.",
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
  const [selectedDomain, setSelectedDomain] = useState("all");

  const visibleDomains =
    selectedDomain === "all"
      ? skillDomains
      : skillDomains.filter((d) => d.id === selectedDomain);

  return (
    <section id="skills" className="py-20 bg-white border-b border-[#e2dfd6]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
              03 / Technical Stack
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Infrastructure, Code &amp; AI Capabilities
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Aligned with cloud infrastructure fundamentals, Linux operations,
              backend engineering, and applied machine learning.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDomain("all")}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedDomain === "all"
                  ? "bg-[#14532d] text-white"
                  : "border border-[#dcd8ce] bg-[#f6f5f0] text-slate-700 hover:border-slate-900"
              }`}
            >
              All Domains
            </button>
            {skillDomains.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDomain(d.id)}
                className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedDomain === d.id
                    ? "bg-[#14532d] text-white"
                    : "border border-[#dcd8ce] bg-[#f6f5f0] text-slate-700 hover:border-slate-900"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid gap-5 ${
            selectedDomain === "all"
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 max-w-3xl"
          }`}
        >
          {visibleDomains.map((domain) => (
            <div
              key={domain.id}
              className="rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#e5e2da] text-[#14532d]">
                    {domain.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {domain.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs text-slate-600 leading-5">
                  {domain.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {domain.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#e2dfd6] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800"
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
