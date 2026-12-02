import { experienceItems, researchItems } from "./journeyData";

export default function Journey() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Teaching & Campus Roles */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Teaching &amp; Roles
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6e6359]">
              University teaching experience and campus leadership.
            </p>
          </div>

          <div className="md:col-span-8 divide-y divide-[#dfd6c5] border-t border-b border-[#dfd6c5]">
            {experienceItems.map((item) => (
              <div key={item.id} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#1a1614]">
                    {item.role}
                  </h3>
                  <span className="text-xs font-semibold text-[#8c1d18]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-[#6e6359]">
                  {item.organization}
                </p>
                <p className="mt-2.5 text-sm leading-6 text-[#4a423b]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Research Papers */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Research Papers
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6e6359]">
              Academic manuscripts written during MCA at Presidency University.
            </p>
          </div>

          <div className="md:col-span-8 divide-y divide-[#dfd6c5] border-t border-b border-[#dfd6c5]">
            {researchItems.map((paper) => (
              <div key={paper.id} className="py-5">
                <h3 className="text-base sm:text-lg font-bold text-[#1a1614] leading-snug">
                  {paper.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#8c1d18]">
                  {paper.venue}
                </p>
                <p className="mt-2.5 text-sm leading-6 text-[#4a423b]">
                  {paper.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
