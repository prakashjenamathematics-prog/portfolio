import profile from "../../assets/images/prakash-profile.jpg";
import { PasapalliCornerInlays } from "../Sambalpuri/SambalpuriMotifs";

export default function HeroDioramaLite({
  loading = false,
  onEnable3D = null,
  webglSupported = true,
}) {
  return (
    <div className="relative flex h-[360px] sm:h-[430px] lg:h-[480px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#E2A03F]/30 bg-[#141118] p-5">
      <PasapalliCornerInlays />

      <div className="flex items-center justify-between gap-2 border-b border-[#E2A03F]/20 pb-3 pt-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#E2A03F]" />
          <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#E2A03F]">
            {loading ? "Preparing 3D Diorama…" : "Lite Architectural View"}
          </span>
        </div>
        <span className="font-odia text-xs text-[#F4EFE6]">
          ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ
        </span>
      </div>

      <div className="my-auto flex flex-col items-center gap-4 py-3">
        <div className="relative h-36 w-36 sm:h-44 sm:w-44 overflow-hidden rounded-lg border-2 border-[#E2A03F]/50 bg-[#18151C] p-1.5 shadow-lg">
          <img
            src={profile}
            alt="Prakash Jena"
            className="h-full w-full rounded object-cover object-top"
          />
        </div>
        <div className="text-center max-w-xs space-y-1.5">
          <p className="font-serif text-base font-bold text-[#F4EFE6]">
            Odisha GIS · Stochastic Math · AWS 2-Tier
          </p>
          <p className="text-xs leading-5 text-[#C5BEB2]">
            {loading
              ? "Loading extruded 30-district Odisha clay topography, brass probability wave, and cloud plinth."
              : "Low-power architectural view active. Switch to 3D Interactive mode anytime to orbit the sculpted tabletop diorama."}
          </p>
          {!loading && onEnable3D && webglSupported && (
            <button
              type="button"
              onClick={onEnable3D}
              className="mt-1 inline-flex min-h-[34px] items-center justify-center rounded border border-[#E2A03F]/45 bg-[#18151C] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#E2A03F] transition-colors hover:bg-[#C83E2B] hover:border-[#C83E2B] hover:text-[#F4EFE6]"
            >
              Switch to 3D Interactive
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono-tech text-[10px]">
        <div className="rounded border border-[#E2A03F]/20 bg-[#18151C] p-2">
          <span className="block font-semibold text-[#E2A03F]">49,413</span>
          <span className="text-[#C5BEB2]">Odisha Villages</span>
        </div>
        <div className="rounded border border-[#E2A03F]/20 bg-[#18151C] p-2">
          <span className="block font-semibold text-[#C83E2B]">R² 0.9438</span>
          <span className="text-[#C5BEB2]">XGBoost Yield</span>
        </div>
        <div className="rounded border border-[#E2A03F]/20 bg-[#18151C] p-2">
          <span className="block font-semibold text-[#7C9070]">Multi-AZ</span>
          <span className="text-[#C5BEB2]">AWS VPC</span>
        </div>
      </div>
    </div>
  );
}
