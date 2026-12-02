import { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";
import ArchitectureDiagram from "./ArchitectureDiagram";

const diagramSupported = new Set([
  "cloudops",
  "krushi",
  "thermalx",
  "presilink",
  "indicrag",
]);

export default function ProjectCard({ project }) {
  const [showArch, setShowArch] = useState(false);
  const hasDiagram = diagramSupported.has(project.diagramType);

  return (
    <article className="py-8 first:pt-2 grid md:grid-cols-12 gap-5 md:gap-8">
      {/* Left Metadata & Direct Links */}
      <div className="md:col-span-4 flex flex-col justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8c1d18]">
            {project.category}
          </p>
          <p className="mt-1 text-xs text-[#6e6359]">{project.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1a1614] underline decoration-[#c7bba6] underline-offset-4 hover:text-[#8c1d18] hover:decoration-[#8c1d18]"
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
              className="inline-flex items-center gap-1.5 text-[#8c1d18] underline decoration-[#b4691e] underline-offset-4 hover:text-[#1a1614]"
            >
              <FaExternalLinkAlt className="text-[10px]" />
              Live Site
            </a>
          )}

          {!project.github && !project.demo && project.accessNote && (
            <span className="text-[#6e6359] font-normal">
              {project.accessNote}
            </span>
          )}

          {hasDiagram && (
            <button
              type="button"
              onClick={() => setShowArch((prev) => !prev)}
              aria-expanded={showArch}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#dfd6c5] bg-white px-2.5 py-1 text-xs font-semibold text-[#4a423b] transition-colors hover:border-[#8c1d18] hover:text-[#8c1d18]"
            >
              Architecture
              {showArch ? (
                <FaChevronUp className="text-[9px]" />
              ) : (
                <FaChevronDown className="text-[9px]" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Right Content */}
      <div className="md:col-span-8">
        <h3 className="text-xl font-bold text-[#1a1614] leading-snug">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-6 text-[#4a423b]">
          {project.summary}
        </p>

        <ul className="mt-3 space-y-1.5">
          {project.highlights.slice(0, 2).map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-6 text-[#3f3832]"
            >
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8c1d18]"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="mt-3.5 text-xs font-medium text-[#6e6359]">
          {project.technologies.join(" · ")}
        </p>

        {hasDiagram && showArch && (
          <ArchitectureDiagram type={project.diagramType} />
        )}
      </div>
    </article>
  );
}
