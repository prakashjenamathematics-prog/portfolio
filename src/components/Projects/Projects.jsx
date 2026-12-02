import { useState } from "react";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import { flagshipProjects, secondaryProjects } from "./projectsData";

const categories = ["All", "Cloud & Linux", "Full-Stack & GIS", "AI & Vision"];

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleFlagship =
    activeCategory === "All"
      ? flagshipProjects
      : flagshipProjects.filter((p) => p.category === activeCategory);

  const visibleSecondary =
    activeCategory === "All"
      ? secondaryProjects
      : secondaryProjects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-20 bg-[#f6f5f0] border-b border-[#e2dfd6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
              02 / Selected Work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Systems, Cloud &amp; AI Projects
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Click any project to inspect its architecture diagram and
              implementation details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#111827] text-white"
                      : "border border-[#dcd8ce] bg-white text-slate-700 hover:border-slate-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Spotlight Grid */}
        {visibleFlagship.length > 0 && (
          <div className="mt-10 grid lg:grid-cols-2 gap-5">
            {visibleFlagship.map((project, idx) => {
              const isDark = idx === 0;
              return (
                <article
                  key={project.id}
                  className={`rounded-2xl border p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                    isDark
                      ? "border-slate-800 bg-[#111827] text-white"
                      : "border-[#dcd8ce] bg-white text-slate-900"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isDark ? "text-emerald-300" : "text-[#14532d]"
                        }`}
                      >
                        {project.number} · {project.category}
                      </span>
                      <span
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-md border ${
                          isDark
                            ? "border-slate-700 bg-slate-800/80 text-slate-300"
                            : "border-[#e5e2da] bg-[#f6f5f0] text-slate-600"
                        }`}
                      >
                        Flagship Build
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold leading-snug">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1 font-mono text-xs ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {project.subtitle}
                    </p>

                    <p
                      className={`mt-4 text-sm leading-6 ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {project.summary}
                    </p>

                    {/* Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className={`rounded-xl border px-3 py-2.5 ${
                            isDark
                              ? "border-slate-800 bg-slate-900/80"
                              : "border-[#e5e2da] bg-[#f6f5f0]"
                          }`}
                        >
                          <p
                            className={`font-mono text-[10px] uppercase ${
                              isDark ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            {m.label}
                          </p>
                          <p className="mt-0.5 font-display text-xs sm:text-sm font-bold">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`mt-6 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                      isDark ? "border-slate-800" : "border-[#efece5]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                        isDark
                          ? "bg-white text-slate-900 hover:bg-slate-100"
                          : "bg-[#14532d] text-white hover:bg-[#166534]"
                      }`}
                    >
                      Inspect Architecture
                      <FaArrowRight className="text-[10px]" />
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                        isDark
                          ? "border-slate-700 text-slate-200 hover:border-slate-500"
                          : "border-[#d6d3c9] text-slate-800 hover:border-slate-900"
                      }`}
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary Project Grid */}
        {visibleSecondary.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleSecondary.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
