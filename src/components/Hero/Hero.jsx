import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

export default function Hero({ onInspectProject }) {
  return (
    <section
      id="home"
      className="pt-24 pb-14 sm:pt-28 sm:pb-18 border-b border-[#e2dfd6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Top Asymmetric Bento Row */}
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 flex">
            <HeroContent />
          </div>
          <div className="lg:col-span-5 flex">
            <HeroImage />
          </div>
        </div>

        {/* Bottom Interactive Bento Strip */}
        <HeroStats onInspectProject={onInspectProject} />
      </div>
    </section>
  );
}
