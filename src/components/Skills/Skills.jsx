import {
  FaCode,
  FaLayerGroup,
  FaBrain,
  FaCloud,
  FaDatabase,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Languages",
    icon: <FaCode />,
    items: ["Python", "Java", "JavaScript", "SQL", "C", "Dart"],
  },
  {
    title: "Full-Stack & Mobile",
    icon: <FaLayerGroup />,
    items: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Bootstrap",
      "Node.js",
      "Express",
      "Flask",
      "FastAPI",
      "Flutter",
      "REST APIs",
      "HTML5 & CSS3",
      "JSP",
    ],
  },
  {
    title: "AI, ML & Computer Vision",
    icon: <FaBrain />,
    items: [
      "TensorFlow",
      "Keras",
      "PyTorch",
      "OpenCV",
      "YOLOv11",
      "Scikit-learn",
      "XGBoost",
      "FAISS",
      "NumPy",
      "Pandas",
      "Grad-CAM",
    ],
  },
  {
    title: "Cloud, DevOps & GIS",
    icon: <FaCloud />,
    items: [
      "AWS (VPC, EC2, ALB, RDS, S3, SSM)",
      "Terraform",
      "Docker",
      "Nginx",
      "Gunicorn",
      "Linux",
      "GeoJSON",
      "Leaflet",
    ],
  },
  {
    title: "Databases & Core CS",
    icon: <FaDatabase />,
    items: [
      "MySQL",
      "MongoDB",
      "SQLite",
      "Git & GitHub",
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">Technical Skills</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Tools &amp; Technologies
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Core languages, frameworks, AI libraries, and cloud infrastructure
            used across production and research builds.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-base text-blue-700">
                  {group.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
