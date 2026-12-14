import { useState } from "react";
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaCopy,
  FaCheck,
  FaMapMarkerAlt,
} from "react-icons/fa";
import profile from "../../assets/images/prakash-profile.jpg";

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
    <div className="relative min-w-0">
      {/* Authentic Location Line */}
      <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#E2A03F]">
        <FaMapMarkerAlt className="text-[11px] text-[#C83E2B] shrink-0" />
        <span>Bengaluru, Karnataka · Originally from Odisha</span>
      </div>

      {/* Identity Header with Framed Portrait */}
      <div className="mt-4 flex items-center gap-4">
        <div className="h-15 w-15 sm:h-17 sm:w-17 shrink-0 overflow-hidden rounded-lg border-2 border-[#E2A03F]/55 bg-[#25222B] p-0.5">
          <img
            src={profile}
            alt="Prakash Jena"
            className="h-full w-full rounded-[5px] object-cover object-top"
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="fluid-h1 font-bold text-[#F4EFE6]">Prakash Jena</h1>
            <span className="font-odia text-lg sm:text-2xl font-medium text-[#E2A03F]">
              ପ୍ରକାଶ ଜେନା
            </span>
          </div>
        </div>
      </div>

      {/* Headline */}
      <p className="mt-4 text-[15px] sm:text-lg font-semibold text-[#E8E1D5] leading-snug">
        MCA Student (2027 Batch) · Java &amp; Python Developer · Full-Stack, AI
        &amp; Cloud
      </p>

      {/* Verbatim Bio */}
      <p className="mt-3.5 prose-justify text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#C5BEB2]">
        I am pursuing my Master of Computer Applications (2025–2027) at
        Presidency University, Bengaluru, building on an M.Sc. in Mathematics
        and university-level teaching experience as an Assistant Professor in
        Odisha. I build full-stack web applications, scalable REST APIs, and
        AI-integrated solutions using Python, JavaScript (React), Java, and SQL,
        alongside Linux-backed AWS cloud architectures—combining end-to-end
        debugging, database design, and modern AI developer tools to accelerate
        testing and delivery.
      </p>

      {/* Primary CTAs */}
      <div className="mt-6 flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C83E2B] px-5 py-2.5 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#B23322]"
        >
          <FaDownload className="text-xs shrink-0" />
          Download Resume
        </a>

        <a
          href="#projects"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#E2A03F]/50 bg-[#25222B] px-5 py-2.5 text-sm font-semibold text-[#F4EFE6] transition-colors hover:border-[#E2A03F] hover:bg-[#2F2B36]"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-semibold text-[#E2A03F] underline decoration-[#C83E2B] decoration-2 underline-offset-4 hover:text-[#F4EFE6]"
        >
          Contact
        </a>
      </div>

      {/* Direct Profile Links */}
      <div className="mt-6 pt-4 border-t border-[#E2A03F]/20 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-[#C5BEB2]">
        <a
          href="https://github.com/prakashjenamathematics-prog"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#F4EFE6] hover:text-[#E2A03F] transition-colors"
        >
          <FaGithub className="text-base shrink-0 text-[#E2A03F]" />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/prakash-jena90789"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#F4EFE6] hover:text-[#E2A03F] transition-colors"
        >
          <FaLinkedin className="text-base shrink-0 text-[#E2A03F]" />
          LinkedIn
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex min-h-[36px] max-w-full items-center gap-1.5 font-medium text-[#C5BEB2] hover:text-[#F4EFE6] text-left transition-colors"
        >
          {copied ? (
            <>
              <FaCheck className="text-xs shrink-0 text-[#7C9070]" />
              <span className="text-[#7C9070] font-mono-tech text-xs">
                Copied email
              </span>
            </>
          ) : (
            <>
              <FaCopy className="text-xs shrink-0 text-[#E2A03F]" />
              <span className="font-mono-tech text-xs underline decoration-[#E2A03F]/40 underline-offset-4 break-all sm:break-normal">
                prakashjena.mathematics@gmail.com
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
