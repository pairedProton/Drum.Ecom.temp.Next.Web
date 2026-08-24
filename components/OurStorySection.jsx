import Image from "next/image";
import OurStoryAnimation from "./OurStoryAnimation";

export default function OurStorySection() {
  return (
    <section className="bg-background w-full relative py-32 overflow-hidden z-10 flex items-center justify-center min-h-[600px] md:min-h-[700px]">
      <OurStoryAnimation />
      
      {/* Background Curved Line */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center z-0 pointer-events-none">
        <img 
          src="/homepage/our-story/curved-line.svg" 
          alt="Curved Background Line" 
          className="w-full h-full object-cover min-w-[1000px] opacity-90"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full flex justify-center">
        
        {/* Orange Box */}
        <div id="our-story-box" className="relative bg-orange rounded-[40px] px-8 py-16 md:px-20 md:py-24 max-w-2xl text-center shadow-xl w-full mt-12 md:mt-24">
          
          {/* Sitting Bull Image positioned on top right of the box */}
          <div id="our-story-bull" className="absolute -top-24 -right-10 md:-top-32 md:-right-24 w-48 md:w-64 lg:w-72 z-20 pointer-events-none">
            <Image
              src="/homepage/our-story/bullthumb.png"
              alt="Bull Thumbs Up"
              width={400}
              height={400}
              className="w-full h-auto drop-shadow-2xl"
              priority
            />
          </div>

          <h2 id="our-story-title" className="text-4xl md:text-5xl font-bold text-yellow font-grandstander mb-8">
            Our Story
          </h2>
          <p id="our-story-text" className="text-white text-lg md:text-xl font-bold leading-relaxed max-w-md mx-auto">
            We started with one simple belief.<br/>
            What you eat everyday should care for you too.
          </p>

        </div>
      </div>
    </section>
  );
}
