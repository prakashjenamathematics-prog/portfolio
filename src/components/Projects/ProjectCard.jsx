import { FaGithub, FaExternalLinkAlt, FaLock } from "react-icons/fa";
import {
  MdCloudDone,
  MdSchool,
  MdMap,
  MdAutoStories,
  MdOutlineSmokeFree,
  MdOutlineEnergySavingsLeaf,
  MdHomeWork,
  MdBloodtype,
  MdOutlineSmartToy,
} from "react-icons/md";

const iconMap = {
  "CloudOps Incident & SLA Platform": (
    <MdCloudDone className="text-2xl text-blue-700" />
  ),
  "PresiLink — University Platform": (
    <MdSchool className="text-2xl text-blue-700" />
  ),
  "ThermalX — Geospatial Event Analysis": (
    <MdMap className="text-2xl text-sky-700" />
  ),
  "IndicRAG — Multilingual Indian-Language RAG": (
    <MdAutoStories className="text-2xl text-indigo-700" />
  ),
  "Cigarette Violation Detection": (
    <MdOutlineSmokeFree className="text-2xl text-slate-700" />
  ),
  "AI Leaf Disease Prediction System": (
    <MdOutlineEnergySavingsLeaf className="text-2xl text-emerald-700" />
  ),
  "Smart Hostel Entry & Exit System": (
    <MdHomeWork className="text-2xl text-blue-700" />
  ),
  "Blood Bank Management System": (
    <MdBloodtype className="text-2xl text-rose-700" />
  ),
};

export default function ProjectCard({ project }) {
  const icon = iconMap[project.title] || (
    <MdOutlineSmartToy className="text-2xl text-blue-700" />
  );

  return (
    <article className="h-full flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-blue-300 hover:shadow-md">
      {/* Top Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
          {icon}
        </div>
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {project.category}
        </span>
      </div>

      {/* Title & Subtitle */}
      <h3 className="mt-4 text-lg font-bold text-slate-900 leading-snug">
        {project.title}
      </h3>
      <p className="mt-1 text-xs font-medium text-blue-700">
        {project.subtitle}
      </p>

      {/* Description */}
      <p className="mt-3 flex-grow text-sm leading-6 text-slate-600">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-900"
          >
            <FaGithub className="text-sm" />
            GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
          >
            <FaExternalLinkAlt className="text-[11px]" />
            Live Demo
          </a>
        )}

        {!project.github && !project.demo && project.accessNote && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <FaLock className="text-[11px]" />
            {project.accessNote}
          </span>
        )}
      </div>
    </article>
  );
}
