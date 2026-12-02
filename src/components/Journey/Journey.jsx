import { experienceItems, researchItems } from "./journeyData";
import JourneyCard from "./JourneyCard";

export default function Journey() {
  return (
    <section
      id="experience"
      className="py-20 bg-[#f6f5f0] border-b border-[#e2dfd6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
            04 / Experience &amp; Research
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Teaching, Campus Roles &amp; Papers
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            University teaching background paired with graduate research in
            multilingual AI and geospatial decision systems.
          </p>
        </div>

        {/* Teaching & Leadership */}
        <div className="mt-10">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Teaching &amp; Leadership Experience
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {experienceItems.map((item) => (
              <JourneyCard
                key={item.id}
                title={item.role}
                subtitle={item.organization}
                period={item.period}
                summary={item.summary}
                tags={item.tags}
              />
            ))}
          </div>
        </div>

        {/* Research Papers */}
        <div className="mt-10">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Research &amp; Technical Papers
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {researchItems.map((paper) => (
              <JourneyCard
                key={paper.id}
                title={paper.title}
                subtitle={paper.venue}
                period={paper.period}
                summary={paper.summary}
                tags={paper.tags}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
