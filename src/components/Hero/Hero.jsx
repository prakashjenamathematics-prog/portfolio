import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section id="home" className="pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
      <div className="site-container">
        <div className="loom-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center p-4 sm:p-8 lg:p-11">
            <div className="min-w-0 lg:col-span-7 order-2 lg:order-1">
              <HeroContent />
            </div>
            <div className="min-w-0 lg:col-span-5 order-1 lg:order-2">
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
