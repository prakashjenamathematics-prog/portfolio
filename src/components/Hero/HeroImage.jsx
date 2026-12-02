import profile from "../../assets/images/prakash-profile.jpg";
import { PasapalliRibbon } from "../Sambalpuri/SambalpuriMotifs";

export default function HeroImage() {
  return (
    <figure className="mx-auto w-full max-w-[320px] sm:max-w-[350px] lg:max-w-none">
      <div className="flex overflow-hidden rounded-md border-2 border-[#1a1614] bg-[#fbf8f1] p-2 shadow-[6px_6px_0px_#dfd6c5]">
        <div className="aspect-[4/4.6] flex-1 overflow-hidden rounded-xs bg-[#f3ede0]">
          <img
            src={profile}
            alt="Prakash Jena portrait"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="ml-2 flex">
          <PasapalliRibbon />
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs text-[#6e6359]">
        <span className="font-medium">Presidency University, Bengaluru</span>
        <span className="font-odia font-medium text-[#8c1d18]">
          ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ
        </span>
      </figcaption>
    </figure>
  );
}
