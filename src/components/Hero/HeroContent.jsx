import { useState } from "react";
import { FaDownload, FaGithub, FaLinkedin, FaCopy, FaCheck } from "react-icons/fa";
import { BandhaMedallion } from "../Sambalpuri/SambalpuriMotifs";

export default function HeroContent() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("prakashjena.mathematics@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:prakashjena.mathematics@gmail.com";
    }
  };

  return (
    <div className="relative">
      {/* Subtle authentic Bandha rosette watermark in top-right of text column */}
      <BandhaMedallion className="hidden sm:block pointer-events-none absolute -top-4 -right-2 h-24 w-24 opacity-[0.08]" />

      <p className="text-xs sm:text-sm font-semibold text-[#8c1d18] tracking-wide">
        Bengaluru, Karnataka · Originally from Odisha
      </p>

      <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1a1614] leading-[1.1]">
          Prakash Jena
        </h1>
        <span className="font-odia text-lg sm:text-xl font-medium text-[#b4691e]">
          ପ୍ରକାଶ ଜେନା
        </span>
      </div>

      <p className="mt-3 text-base sm:text-lg font-semibold text-[#3f3832]">
        MCA Candidate · Cloud Infrastructure, Linux &amp; Backend Developer
      </p>

      <p className="mt-5 prose-justify text-[15px] sm:text-[15.5px] leading-7 text-[#4a423b]">
        I am pursuing my Master of Computer Applications at Presidency
        University, Bengaluru, building on an M.Sc. in Mathematics and hands-on
        teaching experience as an Assistant Professor for B.Tech. students in
        Odisha. My engineering work spans AWS 2-tier cloud infrastructure,
        Linux-hosted web servers, Python and Java backend REST APIs, relational
        databases, and applied AI tools grounded in real regional needs.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8c1d18] px-5 py-2.5 text-sm font-semibold text-[#fbf8f1] transition-colors hover:bg-[#701612]"
        >
          <FaDownload className="text-xs" />
          Download Resume
        </a>

        <a
          href="#projects"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#1a1614] bg-white px-5 py-2.5 text-sm font-semibold text-[#1a1614] transition-colors hover:bg-[#1a1614] hover:text-[#fbf8f1]"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-semibold text-[#8c1d18] underline decoration-[#b4691e] decoration-2 underline-offset-4 hover:text-[#1a1614]"
        >
          Contact
        </a>
      </div>

      {/* Direct Profile Links */}
      <div className="mt-7 pt-5 border-t border-[#ece5d7] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[#4a423b]">
        <a
          href="https://github.com/prakashjenamathematics-prog"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium hover:text-[#8c1d18]"
        >
          <FaGithub className="text-base" />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/prakash-jena90789"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium hover:text-[#8c1d18]"
        >
          <FaLinkedin className="text-base" />
          LinkedIn
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 font-medium text-[#4a423b] hover:text-[#8c1d18]"
        >
          {copied ? (
            <>
              <FaCheck className="text-xs text-[#14532d]" />
              <span className="text-[#14532d]">Copied email</span>
            </>
          ) : (
            <>
              <FaCopy className="text-xs text-[#b4691e]" />
              <span className="underline decoration-[#c7bba6] underline-offset-4">
                prakashjena.mathematics@gmail.com
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
