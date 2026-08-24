import Image from "next/image";
import CrunchBannerAnimation from "./CrunchBannerAnimation";
import ExploreButton from "./ExploreButton";

export default function CrunchBanner() {
  return (
    <section className="w-full flex flex-col md:flex-row relative overflow-hidden">
      <CrunchBannerAnimation />
      
      {/* Left Side */}
      <div className="w-full md:w-1/2 bg-blue relative flex flex-col items-center justify-center py-24 px-8 md:px-16 lg:px-24 min-h-[400px] md:min-h-[500px]">
        <div className="text-center md:text-left w-full max-w-lg z-10">
          <h2 id="crunch-title" className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-grandstander mb-4 leading-tight drop-shadow-sm">
            Crunch Without the Guilt.
          </h2>
          <p id="crunch-subtitle" className="text-white text-base md:text-lg tracking-wider mb-10 font-medium">
            100% Natural • High Protein • No Palm Oil
          </p>
          <div className="flex justify-center md:justify-start">
            <ExploreButton />
          </div>
        </div>

        {/* Sitting Bull SVG */}
        <div id="crunch-bull" className="absolute bottom-[-10px] left-0 w-32 md:w-40 lg:w-48 xl:w-56 z-20">
          <img 
            src="/homepage/crunch-without/bullsitting.svg" 
            alt="Sitting Bull" 
            className="w-full h-auto drop-shadow-xl"
          />
        </div>
      </div>

      {/* Right Side Image */}
      <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-[500px] bg-blue/10">
        <Image
          id="crunch-sideimg"
          src="/homepage/crunch-without/sideimg.png"
          alt="Hands holding Foxnuts"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
    </section>
  );
}
