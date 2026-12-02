import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-slate-50 pt-28 pb-16 sm:pt-32 sm:pb-20 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <HeroContent />
          </div>
          <div className="lg:col-span-5">
            <HeroImage />
          </div>
        </div>

        <HeroStats />
      </div>
    </section>
  );
}
