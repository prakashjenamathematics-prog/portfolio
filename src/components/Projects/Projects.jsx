import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { allProjects } from "./projectsData";

const tabs = ["All", "Cloud & Linux", "Full-Stack & GIS", "AI & Vision"];

export default function Projects() {
  const [activeTab, setActiveTab] = useState("All");

  const visibleProjects =
    activeTab === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Heading + Clean Underlined Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-[#dfd6c5]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Selected Projects
            </h2>
            <p className="mt-2 text-sm text-[#6e6359]">
              Cloud infrastructure, geospatial systems, web platforms, and AI
              research builds.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-1.5 font-medium transition-colors border-b-2 ${
                    selected
                      ? "border-[#8c1d18] text-[#1a1614] font-semibold"
                      : "border-transparent text-[#6e6359] hover:text-[#1a1614]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial List */}
        <div className="divide-y divide-[#dfd6c5]">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
