import {
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function HeroContent() {
  return (
    <div>
      <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 mb-3">
        <FaMapMarkerAlt className="text-blue-700" />
        Bengaluru, Karnataka, India
      </p>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1]">
        Prakash <span className="text-blue-700">Jena</span>
      </h1>

      <p className="mt-3 text-lg sm:text-xl font-semibold text-slate-700">
        MCA Student · Full-Stack Developer · AI/ML &amp; Cloud Engineer
      </p>

      <p className="mt-5 text-base text-slate-600 leading-7 max-w-xl">
        Building scalable full-stack web platforms, GIS-enabled AI systems, and
        high-availability AWS infrastructure. Grounded in an M.Sc. in
        Mathematics and B.Tech. teaching experience.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
        >
          <FaDownload className="text-xs" />
          Download Resume
        </a>

        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-700 hover:text-blue-700"
        >
          <FaEnvelope className="text-xs" />
          Contact
        </a>

        <div className="flex items-center gap-2 sm:ml-2">
          <a
            href="https://github.com/prakashjenamathematics-prog"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-900"
          >
            <FaGithub className="text-lg" />
          </a>

          <a
            href="https://www.linkedin.com/in/prakash-jena90789"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <FaLinkedin className="text-lg" />
          </a>
        </div>
      </div>
    </div>
  );
}
