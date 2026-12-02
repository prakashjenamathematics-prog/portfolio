import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Journey from "./components/Journey/Journey";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Leadership from "./components/Leadership/Leadership";
import Contact from "./components/Contact/Contact";
import ProjectDrawer from "./components/Projects/ProjectDrawer";
import { allProjects } from "./components/Projects/projectsData";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProjectById = (projectId) => {
    const match = allProjects.find((p) => p.id === projectId);
    if (match) setSelectedProject(match);
  };

  return (
    <div className="min-h-screen bg-[#f6f5f0] text-slate-900">
      <Navbar />
      <main>
        <Hero onInspectProject={openProjectById} />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Journey />
        <Education />
        <Leadership />
        <Contact />
      </main>
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
