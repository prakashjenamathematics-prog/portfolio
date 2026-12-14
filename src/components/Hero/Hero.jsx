import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import HeroStats from "./HeroStats";
import HeroDioramaLite from "../ThreeD/HeroDioramaLite";
import { PasapalliCornerInlays } from "../Sambalpuri/SambalpuriMotifs";
import { useThreeD } from "../../context/useThreeD";

const HeroDiorama3D = lazy(() => import("../ThreeD/HeroDiorama3D"));

export default function Hero() {
  const { is3DEnabled, webglSupported, toggle3D } = useThreeD();

  return (
    <section
      id="home"
      className="pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass-card overflow-hidden rounded-[28px]"
        >
          <PasapalliCornerInlays />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-10 items-center p-5 sm:p-8 lg:p-10">
            <div className="min-w-0 lg:col-span-6">
              <HeroContent />
            </div>

            <div className="min-w-0 lg:col-span-6">
              {is3DEnabled ? (
                <Suspense fallback={<HeroDioramaLite loading />}>
                  <HeroDiorama3D />
                </Suspense>
              ) : (
                <HeroDioramaLite
                  onEnable3D={toggle3D}
                  webglSupported={webglSupported}
                />
              )}
            </div>
          </div>

          <HeroStats />
        </motion.div>
      </div>
    </section>
  );
}
