import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profile from "../../assets/images/prakash-profile.jpg";

export default function HeroImage() {
  return (
    <div className="editorial-card w-full p-3.5 flex flex-col justify-between shadow-2xs">
      <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] lg:min-h-0 overflow-hidden rounded-xl bg-[#efece5]">
        <img
          src={profile}
          alt="Prakash Jena portrait"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-3 px-1.5 pt-1">
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900 truncate">
            Prakash Jena
          </p>
          <p className="font-mono text-xs text-slate-500 truncate">
            M.Sc. Math · MCA (2025–2027)
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/prakashjenamathematics-prog"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e2da] bg-[#f6f5f0] text-slate-700 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            <FaGithub className="text-base" />
          </a>
          <a
            href="https://www.linkedin.com/in/prakash-jena90789"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e2da] bg-[#f6f5f0] text-slate-700 transition-colors hover:border-[#14532d] hover:bg-[#14532d] hover:text-white"
          >
            <FaLinkedin className="text-base" />
          </a>
          <a
            href="mailto:prakashjena.mathematics@gmail.com"
            aria-label="Email Prakash"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e2da] bg-[#f6f5f0] text-slate-700 transition-colors hover:border-[#14532d] hover:bg-[#14532d] hover:text-white"
          >
            <FaEnvelope className="text-sm" />
          </a>
        </div>
      </div>
    </div>
  );
}
