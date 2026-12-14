import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Journey from "./components/Journey/Journey";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Leadership from "./components/Leadership/Leadership";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-repeat"
      style={{
        backgroundImage: "url('/textures/paper-texture.jpg')",
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Skills />
      <Projects />
      <Education />
      <Leadership />
      <Contact />
    </div>
  );
}

export default App;