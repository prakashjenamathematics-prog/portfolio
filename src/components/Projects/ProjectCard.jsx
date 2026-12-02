import { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaChevronDown,
  FaChevronUp,
  FaLock,
} from "react-icons/fa";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { SambalpuriCardTrim } from "../Sambalpuri/SambalpuriMotifs";

const diagramSupported = new Set([
  "cloudops",
  "krushi",
  "thermalx",
  "presilink",
  "indicrag",
]);

export default function ProjectCard({ project, featured = false }) {
  const [showArch, setShowArch] = useState(false);
  const hasDiagram = diagramSupported.has(project.diagramType);

  return (
    <article className="loom-card h-full flex flex-col overflow-hidden">
      {/* Authentic woven Pasapalli trim on featured resume projects */}
      {featured ? (
        <SambalpuriCardTrim />
      ) : (
        <div className="h-[3px] w-full bg-[#8c1d18]" aria-hidden="true" />
      )}

      <div className="flex-1 flex flex-col p-6 sm:p-7">
        {/* Category & Tech Subline */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-block rounded-sm bg-[#f3ede0] border border-[#dfd6c5] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#8c1d18]">
            {project.category}
          </span>
          <span className="text-xs font-medium text-[#6e6359]">
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3.5 text-lg sm:text-xl font-bold text-[#1a1614] leading-snug">
          {project.title}
        </h3>

        {/* Justified Summary */}
        <p className="mt-2.5 prose-justify text-sm leading-6 text-[#4a423b]">
          {project.summary}
        </p>

        {/* Justified Key Points */}
        <ul className="mt-3.5 space-y-2 flex-grow">
          {project.highlights.slice(0, 2).map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-6 text-[#3f3832]"
            >
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8c1d18]"
                aria-hidden="true"
              />
              <span className="prose-justify">{point}</span>
            </li>
          ))}
        </ul>

        {/* Technology Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-[#e5dccb] bg-[#fbf8f1] px-2.5 py-1 text-xs font-medium text-[#3f3832]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Inline Expandable Architecture Diagram */}
        {hasDiagram && showArch && (
          <div className="mt-2">
            <ArchitectureDiagram type={project.diagramType} />
          </div>
        )}
      </div>

      {/* Flush Aligned Card Footer */}
      <div className="border-t border-[#ece5d7] bg-[#fbf8f1] px-6 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#1a1614] px-3.5 py-1.5 text-xs font-semibold text-[#fbf8f1] transition-colors hover:bg-[#8c1d18]"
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
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#8c1d18] px-3.5 py-1.5 text-xs font-semibold text-[#fbf8f1] transition-colors hover:bg-[#701612]"
            >
              <FaExternalLinkAlt className="text-[10px]" />
              Live Site
            </a>
          )}

          {!project.github && !project.demo && project.accessNote && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6e6359]">
              <FaLock className="text-[10px]" />
              {project.accessNote}
            </span>
          )}
        </div>

        {hasDiagram && (
          <button
            type="button"
            onClick={() => setShowArch((prev) => !prev)}
            aria-expanded={showArch}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#d4cab7] bg-white px-3 py-1.5 text-xs font-semibold text-[#1a1614] transition-colors hover:border-[#8c1d18] hover:text-[#8c1d18]"
          >
            {showArch ? "Hide Diagram" : "Architecture"}
            {showArch ? (
              <FaChevronUp className="text-[9px]" />
            ) : (
              <FaChevronDown className="text-[9px]" />
            )}
          </button>
        )}
      </div>
    </article>
  );
}
