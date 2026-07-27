import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import projects from "./projectsData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-blue-600 font-semibold">
            My Projects
          </p>

          <h2 className="text-5xl font-bold mt-4 text-slate-900">
            Projects That Showcase My Skills
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mt-6 leading-8">
            These projects demonstrate my experience in Full Stack Development,
            Artificial Intelligence, Machine Learning, Database Management, and
            Software Engineering. Each project reflects practical problem
            solving and modern software development practices.
          </p>
        </motion.div>

        {/* Featured Project */}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-10 shadow-2xl">

            <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-sm font-semibold">
              ⭐ Featured Project
            </span>

            <h2 className="text-4xl font-bold mt-6">
              VisionOS-AI
            </h2>

            <p className="mt-5 max-w-3xl leading-8 text-blue-100">
              VisionOS-AI is an intelligent platform currently under
              development, combining React, Flask, Artificial Intelligence,
              Machine Learning, and modern UI design to deliver powerful,
              real-world software solutions.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              {[
                "React",
                "Vite",
                "Tailwind CSS",
                "Flask",
                "Python",
                "AI",
              ].map((tech) => (
                <span
                  key={tech}
                  className="bg-white/20 px-4 py-2 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}

            </div>
          </div>
        </motion.div>

        {/* Project Grid */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">

          {projects.slice(1).map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <ProjectCard project={project} />
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}