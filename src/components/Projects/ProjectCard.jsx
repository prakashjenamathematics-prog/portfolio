import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaLock, FaCube } from "react-icons/fa";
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
      className="glass-card min-w-0 h-full flex flex-col overflow-hidden"
    >
      {/* Authentic Sambalpuri Pasapalli trim on flagship projects */}
      {featured ? (
        <SambalpuriCardTrim />
      ) : (
        <div className="h-[3px] w-full bg-[#A8241C]" aria-hidden="true" />
      )}

      <div className="relative min-w-0 flex-1 flex flex-col p-5 sm:p-6 lg:p-7">
        <PasapalliCornerInlays />

        {/* Category & Technical Subline */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 pt-1">
          <span className="glass-pill inline-block shrink-0 rounded-full px-3 py-0.5 font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#A8241C]">
            {project.category}
          </span>
          <span className="font-mono-tech text-[11px] font-medium text-[#6C625B] break-words">
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3.5 font-serif text-lg sm:text-xl font-bold text-[#171312] leading-snug">
          {project.title}
        </h3>

        {/* Justified Summary */}
        <p className="mt-2.5 prose-justify text-xs sm:text-sm leading-6 text-[#3E3631]">
          {project.summary}
        </p>

        {/* Key Technical Highlights */}
        <ul className="mt-3.5 space-y-2 flex-grow">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-xs sm:text-sm leading-6 text-[#2C2522]"
            >
              <span
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#A8241C]"
                aria-hidden="true"
              />
              <span className="min-w-0 prose-justify">{point}</span>
            </li>
          ))}
        </ul>

        {/* Frosted iPhone Glass Technology Pills */}
        <div className="mt-4 pt-2 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="glass-pill rounded-xl px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#2A2421]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Frosted Card Action Footer */}
      <div className="border-t border-white/85 bg-white/55 backdrop-blur-lg px-5 sm:px-6 lg:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#171312] transition-all hover:bg-white hover:text-[#A8241C]"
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
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#A8241C] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#8E1D17]"
            >
              <FaExternalLinkAlt className="text-[10px] shrink-0" />
              Live Site
            </a>
          )}

          {project.accessNote && (
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 font-mono-tech text-[11px] text-[#5C534C]">
              <FaLock className="text-[10px] shrink-0 text-[#B57618]" />
              {project.accessNote}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspect3D?.(project)}
          className="glass-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-mono-tech text-xs font-semibold text-[#A8241C] transition-all hover:bg-[#A8241C] hover:text-white hover:border-[#A8241C]"
        >
          <FaCube className="text-[11px] shrink-0" />
          View 3D Architecture
        </button>
      </div>
    </motion.article>
  );
}
