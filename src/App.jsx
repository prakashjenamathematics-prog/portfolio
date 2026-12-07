import {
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

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip loom-canvas text-[#1a1614]">
      <SambalpuriTopBorder />
      <Navbar />
      <main>
        <Hero />
        <SambalpuriDivider />
        <About />
        <SambalpuriDivider />
        <Projects />
        <Skills />
        <Journey />
        <Education />
        <Leadership />
        <Contact />
      </main>
    </div>
  );
}

export default App;
