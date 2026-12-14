import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaLock,
  FaCube,
} from "react-icons/fa";
import {
  SambalpuriCardTrim,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";

export default function ProjectCard({
  project,
  featured = false,
  onInspect3D,
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35 }}
      className="loom-card min-w-0 h-full flex flex-col overflow-hidden"
    >
      {/* Authentic Sambalpuri Pasapalli trim on flagship projects */}
      {featured ? (
        <SambalpuriCardTrim />
      ) : (
        <div className="h-[3px] w-full bg-[#C83E2B]" aria-hidden="true" />
      )}

      <div className="relative min-w-0 flex-1 flex flex-col p-5 sm:p-6 lg:p-7">
        <PasapalliCornerInlays />

        {/* Category & Technical Subline */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 pt-1">
          <span className="inline-block shrink-0 rounded border border-[#E2A03F]/30 bg-[#25222B] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-medium uppercase tracking-wider text-[#E2A03F]">
            {project.category}
          </span>
          <span className="font-mono-tech text-[11px] text-[#A9A195] break-words">
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3.5 font-serif text-lg sm:text-xl font-bold text-[#F4EFE6] leading-snug">
          {project.title}
        </h3>

        {/* Justified Summary */}
        <p className="mt-2.5 prose-justify text-xs sm:text-sm leading-6 text-[#C5BEB2]">
          {project.summary}
        </p>

        {/* Key Technical Highlights */}
        <ul className="mt-3.5 space-y-2 flex-grow">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-xs sm:text-sm leading-6 text-[#DDD6CA]"
            >
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E2A03F]"
                aria-hidden="true"
              />
              <span className="min-w-0 prose-justify">{point}</span>
            </li>
          ))}
        </ul>

        {/* Technology Stack Pills */}
        <div className="mt-4 pt-2 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#E2A03F]/20 bg-[#100E12] px-2.5 py-1 font-mono-tech text-[11px] text-[#E8E1D5]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Flush Action Footer */}
      <div className="border-t border-[#E2A03F]/20 bg-[#141118] px-5 sm:px-6 lg:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#E2A03F]/30 bg-[#18151C] px-3 py-1.5 text-xs font-semibold text-[#F4EFE6] transition-colors hover:border-[#E2A03F] hover:text-[#E2A03F]"
            >
              <FaGithub className="text-sm shrink-0" />
              GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#C83E2B] px-3 py-1.5 text-xs font-semibold text-[#F4EFE6] transition-colors hover:bg-[#B23322]"
            >
              <FaExternalLinkAlt className="text-[10px] shrink-0" />
              Live Site
            </a>
          )}

          {project.accessNote && (
            <span className="inline-flex items-center gap-1.5 rounded border border-[#E2A03F]/20 bg-[#100E12] px-2.5 py-1 font-mono-tech text-[11px] text-[#A9A195]">
              <FaLock className="text-[10px] shrink-0 text-[#E2A03F]" />
              {project.accessNote}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspect3D?.(project)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#E2A03F]/50 bg-[#25222B] px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#E2A03F] transition-colors hover:border-[#C83E2B] hover:bg-[#C83E2B] hover:text-[#F4EFE6]"
        >
          <FaCube className="text-[11px] shrink-0" />
          View 3D Architecture
        </button>
      </div>
    </motion.article>
  );
}
