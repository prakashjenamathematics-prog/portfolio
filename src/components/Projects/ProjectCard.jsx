import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({ project }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">

      {/* Project Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span
          className={`absolute top-4 right-4 px-4 py-1 rounded-full text-xs font-semibold text-white ${
            project.status === "Ongoing"
              ? "bg-amber-500"
              : "bg-emerald-600"
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-2xl font-bold text-slate-900">
          {project.title}
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-700 transition"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>

        </div>

      </div>
    </div>
  );
}