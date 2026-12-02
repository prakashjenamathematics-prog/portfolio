import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiX } from "react-icons/hi";
import { FaGithub, FaExternalLinkAlt, FaLock, FaCheck } from "react-icons/fa";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl border-l border-[#e5e2da]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#efece5] px-6 py-5">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-xs text-slate-500">
                  <span>CASE STUDY {project.number}</span>
                  <span>·</span>
                  <span className="text-[#14532d] font-semibold">
                    {project.category}
                  </span>
                </div>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close case study"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5e2da] bg-[#f6f5f0] text-xl text-slate-700 transition-colors hover:bg-slate-900 hover:text-white"
              >
                <HiX />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Metrics Row */}
              {project.metrics?.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#e5e2da] bg-[#f6f5f0] p-3.5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wide text-slate-500">
                        {m.label}
                      </p>
                      <p className="mt-1 font-display text-sm sm:text-base font-bold text-slate-900">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Architecture Schematic */}
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  System Architecture
                </h3>
                <ArchitectureDiagram type={project.diagramType} />
              </div>

              {/* Overview */}
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Overview
                </h3>
                <p className="text-sm sm:text-base leading-7 text-slate-700">
                  {project.summary}
                </p>
              </div>

              {/* Key Engineering Deliverables */}
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Key Engineering Work
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                    >
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#f0fdf4] text-[10px] text-[#14532d]">
                        <FaCheck />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#e5e2da] bg-[#f6f5f0] px-3 py-1.5 font-mono text-xs font-medium text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-[#efece5] bg-[#f6f5f0] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    <FaGithub />
                    GitHub Repository
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#14532d] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Live Demo
                  </a>
                )}

                {!project.github && !project.demo && project.accessNote && (
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-600">
                    <FaLock className="text-[11px]" />
                    {project.accessNote}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-xl border border-[#d6d3c9] bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
