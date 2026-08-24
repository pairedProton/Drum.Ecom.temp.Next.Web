import Image from "next/image";
import RealStoriesAnimation from "./RealStoriesAnimation";
import RealStoriesSwiper from "./RealStoriesSwiper";

export default function RealStoriesSection() {
  return (
    <section className="bg-blue w-full relative pt-32 pb-16 overflow-hidden z-10">
      <RealStoriesAnimation />
      
      {/* Sitting Bull Image positioned on top left */}
      <div id="real-stories-bull" className="absolute top-0 left-4 md:-top-4 md:left-12 w-32 md:w-48 lg:w-56 z-20 pointer-events-none">
        <Image
          src="/homepage/real-stories/bullstand.svg"
          alt="Bull Standing"
          width={300}
          height={300}
          className="w-full h-auto drop-shadow-xl"
        />
      </div>

      <div className="max-w-[1400px] mx-auto w-full flex flex-col relative z-10">
        
        <div className="text-center w-full px-4 mb-8">
          <h2 id="real-stories-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-grandstander mb-4 drop-shadow-sm">
            Real Stories. Pure Goodness.
          </h2>
          <p id="real-stories-subtitle" className="text-white text-base md:text-lg font-medium max-w-2xl mx-auto drop-shadow-sm">
            See how Taurus Naturals brings wholesome goodness to everyday moments.
          </p>
        </div>

        <RealStoriesSwiper />
        
      </div>
    </section>
  );
}
