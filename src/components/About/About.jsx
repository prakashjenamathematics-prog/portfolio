import {
  FaLaptopCode,
  FaBrain,
  FaCloud,
  FaChalkboardTeacher,
} from "react-icons/fa";

const focusAreas = [
  {
    icon: <FaLaptopCode />,
    title: "Full-Stack Systems",
    caption: "React, Node.js, Flask, FastAPI, Flutter, and REST APIs.",
  },
  {
    icon: <FaBrain />,
    title: "Applied AI & Vision",
    caption: "Deep learning, RAG pipelines, YOLOv11, and XGBoost models.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud & Geospatial",
    caption: "AWS IaaS, Terraform, Docker, Nginx, and GIS mapping.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Math & Teaching",
    caption: "M.Sc. Mathematics and B.Tech. Probability & Stochastic Processes.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-blue-700">About</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Mathematics Meets Software Engineering
            </h2>

            <p className="mt-5 text-base text-slate-600 leading-7">
              I am an MCA student at Presidency University, Bengaluru, with a
              postgraduate degree in Mathematics and experience teaching B.Tech.
              students as an Assistant Professor. My mathematical training gives
              me a rigorous foundation for algorithms, statistical modeling, and
              system architecture.
            </p>

            <p className="mt-4 text-base text-slate-600 leading-7">
              Across my projects and research, I build end-to-end software—from
              multi-role campus platforms and village-level GIS agricultural AI
              to multilingual Retrieval-Augmented Generation and Terraform-managed
              AWS infrastructure.
            </p>
          </div>

          {/* Core Pillars */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {focusAreas.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-700">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-6">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
