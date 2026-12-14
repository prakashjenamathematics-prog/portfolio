import splitPortrait from "../../assets/images/prakash-split-portrait.jpg";
import { PasapalliCornerInlays } from "../Sambalpuri/SambalpuriMotifs";

export default function HeroDioramaLite({
  loading = false,
  onEnable3D = null,
  webglSupported = true,
}) {
  return (
    <div className="glass-subpanel relative flex h-[380px] sm:h-[440px] lg:h-[500px] w-full flex-col justify-between overflow-hidden rounded-[20px] p-5">
      <PasapalliCornerInlays />

      <div className="flex items-center justify-between gap-2 border-b border-[#C78A2B]/20 pb-3 pt-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#A8241C]" />
          <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#A8241C]">
            {loading ? "Preparing 3D Map & Portrait…" : "Lite Glass View"}
          </span>
        </div>
        <span className="font-odia text-xs font-semibold text-[#B57618]">
          ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ
        </span>
      </div>

      <div className="my-auto flex flex-col items-center gap-3.5 py-2">
        <div className="relative h-44 w-44 sm:h-48 sm:w-48 overflow-hidden rounded-2xl border-2 border-white bg-white/80 p-1 shadow-[0_14px_32px_rgba(34,21,16,0.12)]">
          <img
            src={splitPortrait}
            alt="Prakash Jena — Mathematics and Software Engineering Split Portrait"
            className="h-full w-full rounded-xl object-cover object-top"
          />
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-lg bg-white/85 backdrop-blur-md px-2 py-0.5 font-mono-tech text-[9.5px] font-semibold shadow-xs">
            <span className="text-[#A8241C]">∫ Math</span>
            <span className="text-[#C78A2B]">|</span>
            <span className="text-[#1E293B]">&lt;/&gt; Software</span>
          </div>
        </div>

        <div className="text-center max-w-xs space-y-1.5">
          <p className="font-serif text-base font-bold text-[#171312]">
            Odisha GIS · Math &amp; Software · AWS 2-Tier
          </p>
          <p className="text-xs leading-5 text-[#4D443E]">
            {loading
              ? "Loading 3D Odisha terracotta map, floating split-dress portrait medallion, brass probability wave, and cloud plinth."
              : "Low-power frosted glass mode active. Enable 3D Interactive anytime to orbit the sculpted map and moving portrait."}
          </p>
          {!loading && onEnable3D && webglSupported && (
            <button
              type="button"
              onClick={onEnable3D}
              className="mt-1 inline-flex min-h-[34px] items-center justify-center rounded-xl bg-[#A8241C] px-3.5 py-1 font-mono-tech text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-[#8E1D17]"
            >
              Switch to 3D Interactive
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono-tech text-[10px]">
        <div className="glass-pill rounded-xl p-2">
          <span className="block font-semibold text-[#A8241C]">49,413</span>
          <span className="text-[#5C534C]">Odisha Villages</span>
        </div>
        <div className="glass-pill rounded-xl p-2">
          <span className="block font-semibold text-[#B57618]">R² 0.9438</span>
          <span className="text-[#5C534C]">XGBoost Yield</span>
        </div>
        <div className="glass-pill rounded-xl p-2">
          <span className="block font-semibold text-[#4E6B52]">Multi-AZ</span>
          <span className="text-[#5C534C]">AWS VPC</span>
        </div>
      </div>
    </div>
  );
}
