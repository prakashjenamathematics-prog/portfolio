import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section id="home" className="pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="loom-card overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 lg:p-12">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <HeroContent />
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <HeroImage />
            </div>
          </div>

          {/* Woven Charcoal Paara Anchor Strip */}
          <HeroStats />
        </div>
      </div>
    </section>
  );
}
