import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { allProjects } from "./projectsData";
import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

const tabs = ["All", "Full-Stack & APIs", "AI & GIS", "Cloud & Linux"];
const featuredIds = new Set([
  "thermalx",
  "krushi-samruddhi",
  "presilink",
  "blood-bank",
  "cloudops-iaas",
]);

export default function Projects({ onInspect3D }) {
  const [activeTab, setActiveTab] = useState("All");

  const visibleProjects =
    activeTab === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="section-pad">
      <div className="site-container">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-[#E2A03F]/20">
          <div className="min-w-0 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#F4EFE6]">
                Selected Projects
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#C5BEB2]">
              Full-stack web and API systems, applied AI/GIS platforms, and
              cloud infrastructure deployments. Click{" "}
              <span className="font-semibold text-[#E2A03F]">
                View 3D Architecture
              </span>{" "}
              on any card to orbit its interactive multi-tier system blueprint.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 shrink-0"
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
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-[#C83E2B] text-[#F4EFE6]"
                      : "border border-[#E2A03F]/25 bg-[#18151C] text-[#C5BEB2] hover:border-[#E2A03F]/60 hover:text-[#F4EFE6]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive 1-col Mobile / 2-col Desktop Handloom Card Grid */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={featuredIds.has(project.id)}
              onInspect3D={onInspect3D}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
