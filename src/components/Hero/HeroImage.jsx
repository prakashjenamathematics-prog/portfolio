import profile from "../../assets/images/prakash-profile.jpg";
import { PasapalliRibbon } from "../Sambalpuri/SambalpuriMotifs";

export default function HeroImage() {
  return (
    <figure className="mx-auto max-w-[330px] md:max-w-none">
      <div className="flex overflow-hidden rounded-sm border border-[#1a1614] bg-white p-2 shadow-[6px_6px_0px_#dfd6c5]">
        <div className="aspect-[4/4.7] flex-1 overflow-hidden bg-[#f4efe3]">
          <img
            src={profile}
            alt="Prakash Jena"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="ml-2 flex">
          <PasapalliRibbon />
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-between text-xs text-[#6e6359]">
        <span>Presidency University, Bengaluru</span>
        <span className="font-odia text-[#8c1d18]">ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ</span>
      </figcaption>
    </figure>
  );
}
