import { FaDownload, FaEnvelope } from "react-icons/fa";

export default function HeroContent() {
  return (
    <div>

      <p className="text-blue-600 font-semibold text-lg mb-4">
        👋 Hello, I'm
      </p>

      <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
        Prakash
        <span className="text-blue-600"> Jena</span>
      </h1>

      <h2 className="mt-6 text-3xl font-bold text-slate-700">
        Software Engineer
      </h2>

      <p className="text-xl mt-2 text-blue-600 font-semibold">
        Java Developer | AI & Machine Learning Enthusiast
      </p>

      <p className="mt-7 text-slate-600 leading-8 max-w-xl">
        Passionate MCA student with strong analytical thinking,
        problem-solving skills, and practical experience in Java,
        Artificial Intelligence, and Software Engineering. Dedicated
        to building intelligent software solutions for real-world
        challenges.
      </p>

      <div className="mt-10 flex flex-wrap gap-5">

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-white font-semibold shadow-lg transition hover:bg-blue-700">
          <FaDownload />
          Download Resume
        </button>

        <button
  onClick={() =>
    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
  }
  className="flex items-center gap-2 rounded-xl border-2 border-blue-600 px-7 py-4 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
>
  <FaEnvelope />
  Contact Me
</button>

      </div>

    </div>
  );
}