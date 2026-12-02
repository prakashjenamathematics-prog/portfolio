import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section id="home" className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <HeroContent />
          </div>
          <div className="md:col-span-5 order-1 md:order-2">
            <HeroImage />
          </div>
        </div>
      </div>
    </section>
  );
}
