import { lazy, Suspense, useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThreeDProvider } from "./context/ThreeDContext";
import {
  SambalpuriPageBackdrop,
  SambalpuriTopBorder,
  SambalpuriDivider,
} from "./components/Sambalpuri/SambalpuriMotifs";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Journey from "./components/Journey/Journey";
import Education from "./components/Education/Education";
import Leadership from "./components/Leadership/Leadership";
import Contact from "./components/Contact/Contact";

const Architecture3DModal = lazy(
  () => import("./components/ThreeD/Architecture3DModal")
);

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThreeDProvider>
        <div className="min-h-screen w-full overflow-x-clip sambalpuri-white-canvas text-[#171312]">
          {/* Authentic Sambalpuri Bandha & Pasapalli Background Layer behind iPhone Glass Cards */}
          <SambalpuriPageBackdrop />

          <div className="relative z-10">
            <SambalpuriTopBorder />
            <Navbar />
            <main>
              <Hero />
              <SambalpuriDivider />
              <About />
              <SambalpuriDivider />
              <Projects onInspect3D={setSelectedProject} />
              <SambalpuriDivider />
              <Skills />
              <SambalpuriDivider />
              <Journey />
              <SambalpuriDivider />
              <Education />
              <SambalpuriDivider />
              <Leadership />
              <Contact />
            </main>
          </div>

          {selectedProject && (
            <Suspense
              fallback={
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-[#171312]/40 backdrop-blur-md p-4"
                  role="status"
                  aria-live="polite"
                >
                  <div className="glass-card px-6 py-4 text-center">
                    <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#A8241C]">
                      Loading 3D Architecture Blueprint…
                    </p>
                    <p className="mt-1 font-serif text-sm font-bold text-[#171312]">
                      {selectedProject.title}
                    </p>
                  </div>
                </div>
              }
            >
              <Architecture3DModal
                project={selectedProject}
                onClose={handleCloseModal}
              />
            </Suspense>
          )}
        </div>
      </ThreeDProvider>
    </MotionConfig>
  );
}

export default App;
