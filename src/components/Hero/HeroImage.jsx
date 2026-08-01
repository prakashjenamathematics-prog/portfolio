import profile from "../../assets/images/prakash.png";

export default function HeroImage() {
  return (
    <div className="flex justify-center lg:justify-end">
      <div className="relative">

        {/* Outer Glow */}
        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl scale-110"></div>

        {/* Gradient Ring */}
        <div className="relative w-[380px] h-[380px] rounded-full bg-gradient-to-br from-blue-600 via-indigo-500 to-cyan-400 p-2 shadow-2xl">

          {/* White Ring */}
          <div className="w-full h-full rounded-full bg-white p-2">

            {/* Image */}
            <div className="w-full h-full overflow-hidden rounded-full">
              <img
                src={profile}
                alt="Prakash Jena"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}