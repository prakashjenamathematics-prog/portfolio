import profile from "../../assets/images/prakash-profile.jpg";
import { PasapalliRibbon } from "../Sambalpuri/SambalpuriMotifs";

export default function HeroImage() {
  return (
    <figure className="mx-auto w-full max-w-[230px] sm:max-w-[290px] md:max-w-[320px] lg:max-w-[350px]">
      <div className="flex overflow-hidden rounded-md border-2 border-[#1a1614] bg-[#fbf8f1] p-1.5 sm:p-2 shadow-[4px_4px_0px_#dfd6c5] sm:shadow-[6px_6px_0px_#dfd6c5]">
        <div className="aspect-[4/4.3] sm:aspect-[4/4.5] flex-1 overflow-hidden rounded-xs bg-[#f3ede0]">
          <img
            src={profile}
            alt="Prakash Jena portrait"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="ml-1.5 sm:ml-2 flex">
          <PasapalliRibbon />
        </div>
      </div>

      <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-[#6e6359]">
        <span className="font-medium">Presidency University, Bengaluru</span>
        <span className="font-odia font-medium text-[#8c1d18]">
          ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ
        </span>
      </figcaption>
    </figure>
  );
}
