import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaLock,
} from "react-icons/fa";

export default function ProjectCard({ project, onSelect }) {
  return (
    <article className="editorial-card group h-full flex flex-col p-6 transition-all duration-200 hover:border-[#14532d]/50 hover:shadow-md">
      {/* Meta Row */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-slate-400">
          {project.number}
        </span>
        <span className="rounded-md bg-[#f6f5f0] border border-[#e5e2da] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
          {project.category}
        </span>
      </div>

      {/* Title */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="mt-4 text-left focus:outline-none"
      >
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#14532d] transition-colors leading-snug">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-[#14532d]">
          {project.subtitle}
        </p>
      </button>

      {/* Summary */}
      <p className="mt-3 flex-grow text-sm leading-6 text-slate-600">
        {project.summary}
      </p>

      {/* Stack */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[#e5e2da] bg-[#f6f5f0] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-4 border-t border-[#efece5] flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#14532d] hover:underline"
        >
          Architecture
          <FaArrowRight className="text-[10px]" />
        </button>

        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#d6d3c9] bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              <FaGithub />
              GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#14532d] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <FaExternalLinkAlt className="text-[10px]" />
              Live
            </a>
          )}

          {!project.github && !project.demo && project.accessNote && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
              <FaLock className="text-[10px]" />
              {project.accessNote}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
