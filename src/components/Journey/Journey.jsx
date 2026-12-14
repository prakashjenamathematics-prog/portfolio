import { experienceItems, researchItems } from "./journeyData";
import {
  BandhaBullet,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";

export default function Journey() {
  return (
    <section id="experience" className="section-pad">
      <div className="site-container space-y-12 sm:space-y-14">
        {/* Teaching & Leadership */}
        <div>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#F4EFE6]">
                Teaching &amp; Leadership
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#C5BEB2]">
              Undergraduate engineering instruction in Odisha paired with
              technical event leadership at Presidency University.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {experienceItems.map((item) => (
              <article
                key={item.id}
                className="loom-card p-5 sm:p-6 border-l-4 border-l-[#C83E2B] flex flex-col overflow-hidden"
              >
                <PasapalliCornerInlays />
                <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#F4EFE6]">
                    {item.role}
                  </h3>
                  <span className="rounded border border-[#E2A03F]/30 bg-[#100E12] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#E2A03F] shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#B85D3B]">
                  {item.organization}
                </p>

                <p className="mt-2.5 flex-grow prose-justify text-xs sm:text-sm leading-6 text-[#C5BEB2]">
                  {item.summary}
                </p>

                {item.tags?.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#E2A03F]/15 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E2A03F]/20 bg-[#100E12] px-2.5 py-1 font-mono-tech text-[11px] text-[#E8E1D5]"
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
              <h2 className="fluid-h2 font-bold text-[#F4EFE6]">
                Research Papers
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#C5BEB2]">
              Graduate research exploring multilingual retrieval for Indian
              languages and geospatial decision-support architectures for
              Odisha.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {researchItems.map((paper) => (
              <article
                key={paper.id}
                className="loom-card p-5 sm:p-6 border-l-4 border-l-[#E2A03F] flex flex-col overflow-hidden"
              >
                <PasapalliCornerInlays />
                <h3 className="mt-1 font-serif text-base sm:text-lg font-bold text-[#F4EFE6] leading-snug">
                  {paper.title}
                </h3>

                <p className="mt-1.5 font-mono-tech text-[11.5px] font-medium text-[#E2A03F]">
                  {paper.venue}
                </p>

                <p className="mt-2.5 flex-grow prose-justify text-xs sm:text-sm leading-6 text-[#C5BEB2]">
                  {paper.summary}
                </p>

                {paper.tags?.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#E2A03F]/15 flex flex-wrap gap-1.5">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E2A03F]/20 bg-[#100E12] px-2.5 py-1 font-mono-tech text-[11px] text-[#E8E1D5]"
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
