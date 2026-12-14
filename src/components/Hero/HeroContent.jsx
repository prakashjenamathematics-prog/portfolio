import { useState } from "react";
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaCopy,
  FaCheck,
  FaMapMarkerAlt,
} from "react-icons/fa";
import splitPortrait from "../../assets/images/prakash-split-portrait.jpg";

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
      {/* Location Line */}
      <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#A8241C]">
        <FaMapMarkerAlt className="text-[11px] text-[#C78A2B] shrink-0" />
        <span>Bengaluru, Karnataka · Originally from Odisha</span>
      </div>

      {/* Identity Header with Framed Math/Software Split-Dress Portrait */}
      <div className="mt-4 flex items-center gap-4">
        <div className="relative h-18 w-18 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-white/85 p-0.5 shadow-[0_8px_22px_rgba(34,21,16,0.12)]">
          <img
            src={splitPortrait}
            alt="Prakash Jena — Mathematics and Software Split Portrait"
            className="h-full w-full rounded-[13px] object-cover object-top"
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="fluid-h1 font-bold text-[#171312]">Prakash Jena</h1>
            <span className="font-odia text-lg sm:text-2xl font-semibold text-[#B57618]">
              ପ୍ରକାଶ ଜେନା
            </span>
          </div>
          <p className="mt-1 font-mono-tech text-[11px] font-medium text-[#5C534C]">
            <span className="text-[#A8241C]">Mathematics</span> ·{" "}
            <span className="text-[#1E293B]">Software Engineering</span>
          </p>
        </div>
      </div>

      {/* Headline */}
      <p className="mt-4 text-[15px] sm:text-lg font-semibold text-[#2A2421] leading-snug">
        MCA Student (2027 Batch) · Java &amp; Python Developer · Full-Stack, AI
        &amp; Cloud
      </p>

      {/* Verbatim Bio */}
      <p className="mt-3.5 prose-justify text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#3E3631]">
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
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#A8241C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(168,36,28,0.25)] transition-all hover:bg-[#8E1D17]"
        >
          <FaDownload className="text-xs shrink-0" />
          Download Resume
        </a>

        <a
          href="#projects"
          className="glass-pill inline-flex min-h-[44px] items-center justify-center rounded-2xl px-5 py-2.5 text-sm font-semibold text-[#171312] transition-all hover:bg-white hover:text-[#A8241C]"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-semibold text-[#A8241C] underline decoration-[#C78A2B] decoration-2 underline-offset-4 hover:text-[#171312]"
        >
          Contact
        </a>
      </div>

      {/* Direct Profile Links */}
      <div className="mt-6 pt-4 border-t border-[#C78A2B]/20 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-[#4D443E]">
        <a
          href="https://github.com/prakashjenamathematics-prog"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#171312] hover:text-[#A8241C] transition-colors"
        >
          <FaGithub className="text-base shrink-0 text-[#A8241C]" />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/prakash-jena90789"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#171312] hover:text-[#A8241C] transition-colors"
        >
          <FaLinkedin className="text-base shrink-0 text-[#A8241C]" />
          LinkedIn
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex min-h-[36px] max-w-full items-center gap-1.5 font-medium text-[#3E3631] hover:text-[#A8241C] text-left transition-colors"
        >
          {copied ? (
            <>
              <FaCheck className="text-xs shrink-0 text-[#4E6B52]" />
              <span className="text-[#4E6B52] font-mono-tech text-xs font-semibold">
                Copied email
              </span>
            </>
          ) : (
            <>
              <FaCopy className="text-xs shrink-0 text-[#B57618]" />
              <span className="font-mono-tech text-xs underline decoration-[#C78A2B]/50 underline-offset-4 break-all sm:break-normal">
                prakashjena.mathematics@gmail.com
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
