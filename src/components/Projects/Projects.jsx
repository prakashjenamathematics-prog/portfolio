import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import projects from "./projectsData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-blue-700 font-semibold">
           M Y    P R O J E C T S
          </div>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
            Featured Projects
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-600 leading-8">
            Building intelligent software solutions using Artificial
            Intelligence, Machine Learning, Computer Vision,
            Full-Stack Development, and modern web technologies.
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 shadow-2xl">

            {/* Background Blur */}
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"></div>

            <div className="relative p-10 md:p-14 text-white">

              <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                ⭐ Featured Project
              </span>

              <h2 className="mt-6 text-4xl md:text-5xl font-bold">
                VisionOS-AI
              </h2>

              <p className="mt-6 max-w-3xl leading-8 text-blue-100">
                VisionOS-AI is an intelligent software platform built using
                React, Flask, Python, Artificial Intelligence, and Machine
                Learning to deliver modern vision-based applications with a
                responsive and scalable architecture.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "React",
                  "Vite",
                  "Tailwind CSS",
                  "Flask",
                  "Python",
                  "Machine Learning",
                  "AI",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.slice(1).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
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