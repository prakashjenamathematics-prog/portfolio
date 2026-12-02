import { experienceItems, researchItems } from "./journeyData";
import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

export default function Journey() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
        {/* Teaching & Campus Roles */}
        <div>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
                Teaching &amp; Leadership
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
              Undergraduate engineering instruction in Odisha paired with
              technical event leadership at Presidency University.
            </p>
          </div>

          <div className="mt-7 grid md:grid-cols-2 gap-6 items-stretch">
            {experienceItems.map((item) => (
              <article
                key={item.id}
                className="loom-card p-6 border-l-4 border-l-[#8c1d18] flex flex-col"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#1a1614]">
                    {item.role}
                  </h3>
                  <span className="rounded-sm bg-[#f3ede0] px-2.5 py-0.5 text-xs font-semibold text-[#8c1d18]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1 text-sm font-semibold text-[#6e6359]">
                  {item.organization}
                </p>

                <p className="mt-3 flex-grow prose-justify text-sm leading-6 text-[#4a423b]">
                  {item.summary}
                </p>

                {item.tags?.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-[#ece5d7] flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-[#e5dccb] bg-[#fbf8f1] px-2.5 py-1 text-xs font-medium text-[#3f3832]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Research Papers */}
        <div>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
                Research Papers
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
              Graduate research exploring multilingual retrieval for Indian
              languages and geospatial decision-support architectures for
              Odisha.
            </p>
          </div>

          <div className="mt-7 grid md:grid-cols-2 gap-6 items-stretch">
            {researchItems.map((paper) => (
              <article
                key={paper.id}
                className="loom-card p-6 border-l-4 border-l-[#b4691e] flex flex-col"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#1a1614] leading-snug">
                  {paper.title}
                </h3>

                <p className="mt-1.5 text-xs font-semibold text-[#8c1d18]">
                  {paper.venue}
                </p>

                <p className="mt-3 flex-grow prose-justify text-sm leading-6 text-[#4a423b]">
                  {paper.summary}
                </p>

                {paper.tags?.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-[#ece5d7] flex flex-wrap gap-1.5">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-[#e5dccb] bg-[#fbf8f1] px-2.5 py-1 text-xs font-medium text-[#3f3832]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
