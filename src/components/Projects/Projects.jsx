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
        {/* Frosted Section Header + iPhone Segmented Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-[#C78A2B]/25">
          <div className="min-w-0 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#171312]">
                Selected Projects
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#3E3631]">
              Full-stack web and API systems, applied AI/GIS platforms, and
              cloud infrastructure deployments. Click{" "}
              <span className="font-semibold text-[#A8241C]">
                View 3D Architecture
              </span>{" "}
              on any card to orbit its interactive multi-tier system blueprint.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-pill inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5 shrink-0"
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
                  className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                    selected
                      ? "bg-[#A8241C] text-white shadow-xs"
                      : "text-[#3E3631] hover:bg-white/80 hover:text-[#171312]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive 1-col Mobile / 2-col Desktop iPhone Glass Card Grid */}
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
