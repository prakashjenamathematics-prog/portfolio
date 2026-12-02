import { useState } from "react";
import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";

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
    <div>
      <p className="text-sm font-medium text-[#8c1d18]">
        Bengaluru, India · Originally from Odisha
      </p>

      <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#1a1614] leading-[1.12]">
        Prakash Jena
      </h1>

      <p className="mt-2.5 text-lg font-semibold text-[#4a423b]">
        MCA Candidate · Cloud Infrastructure, Linux &amp; Backend Development
      </p>

      <p className="mt-5 text-[15.5px] leading-7 text-[#4a423b] max-w-xl">
        I&apos;m pursuing my MCA at Presidency University, Bengaluru, after
        completing an M.Sc. in Mathematics and teaching B.Tech. engineering
        students as an Assistant Professor in Odisha. I build Linux-hosted cloud
        infrastructure on AWS, REST APIs in Python and Java, relational database
        systems, and practical AI applications rooted in regional problems.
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
          href="#contact"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#1a1614] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#1a1614] transition-colors hover:bg-[#1a1614] hover:text-[#fbf8f1]"
        >
          Contact
        </a>
      </div>

      {/* Quiet Plain Links */}
      <div className="mt-7 pt-5 border-t border-[#dfd6c5] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#4a423b]">
        <a
          href="https://github.com/prakashjenamathematics-prog"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium hover:text-[#8c1d18]"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/prakash-jena90789"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium hover:text-[#8c1d18]"
        >
          <FaLinkedin />
          LinkedIn
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="font-medium underline decoration-[#c7bba6] underline-offset-4 hover:text-[#8c1d18] hover:decoration-[#8c1d18]"
        >
          {copied ? "Copied email!" : "prakashjena.mathematics@gmail.com"}
        </button>
      </div>
    </div>
  );
}
