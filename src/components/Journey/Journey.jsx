import { experienceItems, researchItems } from "./journeyData";
import JourneyCard from "./JourneyCard";

export default function Journey() {
  return (
    <section
      id="experience"
      className="py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">
            Experience &amp; Research
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Teaching, Leadership &amp; Papers
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Academic teaching experience alongside ongoing MCA research in
            multilingual AI and agricultural GIS.
          </p>
        </div>

        {/* Experience */}
        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Experience
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {experienceItems.map((item) => (
              <JourneyCard
                key={item.id}
                title={item.role}
                subtitle={item.organization}
                period={item.period}
                summary={item.summary}
                tags={item.highlights}
              />
            ))}
          </div>
        </div>

        {/* Research Papers */}
        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Research &amp; Technical Papers
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {researchItems.map((paper) => (
              <JourneyCard
                key={paper.id}
                title={paper.title}
                subtitle={paper.venue}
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
