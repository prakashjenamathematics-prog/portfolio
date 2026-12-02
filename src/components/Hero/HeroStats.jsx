import { FaArrowRight, FaChalkboardTeacher, FaAward } from "react-icons/fa";

export default function HeroStats({ onInspectProject }) {
  return (
    <div className="mt-5 grid md:grid-cols-12 gap-5">
      {/* Dark Ink Cloud Architecture Spotlight Tile */}
      <button
        type="button"
        onClick={() => onInspectProject?.("cloudops-iaas")}
        className="md:col-span-6 text-left rounded-2xl border border-slate-800 bg-[#111827] p-6 text-white transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#14532d]"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            Featured Architecture · AWS IaaS
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
            Inspect
            <FaArrowRight className="text-[10px]" />
          </span>
        </div>

        <h2 className="mt-2.5 text-lg sm:text-xl font-bold text-white">
          CloudOps — 2-Tier Highly Available VPC
        </h2>

        {/* Crisp Mini Schematic */}
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded-md border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-slate-200">
            ALB :80
          </span>
          <span className="text-slate-500">→</span>
          <span className="rounded-md border border-emerald-900 bg-emerald-950/70 px-2.5 py-1 text-emerald-200">
            Multi-AZ EC2 · Nginx/Flask
          </span>
          <span className="text-slate-500">→</span>
          <span className="rounded-md border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-slate-200">
            Private RDS MySQL
          </span>
        </div>
      </button>

      {/* Teaching Pedigree Tile */}
      <div className="md:col-span-3 editorial-card p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0fdf4] text-[#14532d]">
            <FaChalkboardTeacher className="text-lg" />
          </div>
          <span className="font-mono text-xs text-slate-500">2024–Jul 2025</span>
        </div>
        <div className="mt-4">
          <p className="font-display text-base font-bold text-slate-900">
            Assistant Professor
          </p>
          <p className="mt-1 text-xs text-slate-600 leading-5">
            Mathematics (B.Tech.) · KGITIM, Odisha
          </p>
        </div>
      </div>

      {/* State Honors Tile */}
      <div className="md:col-span-3 editorial-card p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0fdf4] text-[#14532d]">
            <FaAward className="text-lg" />
          </div>
          <span className="font-mono text-xs text-slate-500">Odisha State</span>
        </div>
        <div className="mt-4">
          <p className="font-display text-base font-bold text-slate-900">
            2 State Awards
          </p>
          <p className="mt-1 text-xs text-slate-600 leading-5">
            Rajiv Gandhi Prativa Puraskar &amp; State NSS
          </p>
        </div>
      </div>
    </div>
  );
}
