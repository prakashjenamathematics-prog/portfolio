import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import projects, { featuredProject } from "./projectsData";

const filters = ["All", "AI & ML", "Full-Stack", "Cloud & GIS"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading + Filter Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Projects</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Selected Engineering Work
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Production cloud systems, full-stack platforms, geospatial tools,
              and applied AI applications.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Project Spotlight */}
        {(activeFilter === "All" || activeFilter === featuredProject.category) && (
          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 lg:p-10 text-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                {featuredProject.subtitle}
              </span>
              <a
                href={featuredProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100"
              >
                <FaGithub className="text-sm" />
                View Repository
              </a>
            </div>

            <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
              {featuredProject.title}
            </h3>

            <p className="mt-4 max-w-4xl text-sm sm:text-base leading-7 text-slate-300">
              {featuredProject.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {featuredProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Project Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
