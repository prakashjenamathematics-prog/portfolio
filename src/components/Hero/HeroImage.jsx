import profile from "../../assets/images/prakash.png";

export default function HeroImage() {
  return (
    <div className="flex justify-center lg:justify-end">
      <div className="w-64 sm:w-80 lg:w-[340px] rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-slate-100">
          <img
            src={profile}
            alt="Prakash Jena portrait"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="mt-3 flex items-center justify-between px-1 text-xs text-slate-600">
          <span className="font-semibold text-slate-900">
            Presidency University
          </span>
          <span>MCA · 2025–Present</span>
        </div>
      </div>
    </div>
  );
}
