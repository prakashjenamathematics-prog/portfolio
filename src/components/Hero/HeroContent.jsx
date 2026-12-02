import { useState } from "react";
import {
  FaDownload,
  FaArrowRight,
  FaCopy,
  FaCheck,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function HeroContent() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("prakashjena.mathematics@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:prakashjena.mathematics@gmail.com";
    }
  };

  return (
    <div className="editorial-card w-full p-7 sm:p-10 flex flex-col justify-between shadow-2xs">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-[#efece5]">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-600">
            <FaMapMarkerAlt className="text-[#14532d]" />
            Bengaluru, Karnataka, India
          </span>
          <span className="font-mono text-xs font-medium text-[#14532d]">
            MCA · Presidency University
          </span>
        </div>

        <h1 className="mt-7 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 leading-[1.06]">
          Prakash Jena
        </h1>

        <p className="mt-3 text-lg sm:text-xl font-semibold text-[#14532d]">
          Cloud Infrastructure, Linux &amp; Full-Stack Engineer
        </p>

        <p className="mt-5 text-base text-slate-600 leading-7 max-w-xl">
          MCA candidate building resilient AWS 2-tier infrastructure, Linux
          backend services, geospatial platforms, and applied AI systems—backed
          by an M.Sc. in Mathematics and B.Tech. university teaching experience.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "AWS & Terraform",
            "Linux & Networking",
            "Python · Java · SQL",
            "React · Flask · REST",
          ].map((item) => (
            <span
              key={item}
              className="rounded-lg border border-[#e5e2da] bg-[#f6f5f0] px-3 py-1 font-mono text-xs font-medium text-slate-700"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Primary Action Row */}
      <div className="mt-8 pt-6 border-t border-[#efece5] flex flex-wrap items-center gap-3">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14532d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
        >
          <FaDownload className="text-xs" />
          Download Resume
        </a>

        <a
          href="#projects"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d6d3c9] bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-900"
        >
          View Projects
          <FaArrowRight className="text-xs" />
        </a>

        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-transparent bg-[#f6f5f0] px-4 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#d6d3c9] hover:text-slate-900"
        >
          {copied ? (
            <>
              <FaCheck className="text-[#14532d]" />
              Email Copied
            </>
          ) : (
            <>
              <FaCopy />
              Copy Email
            </>
          )}
        </button>
      </div>
    </div>
  );
}
