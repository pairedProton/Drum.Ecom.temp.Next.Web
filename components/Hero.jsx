import Image from "next/image";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  return (
    <section className="bg-blue w-full relative pt-12 pb-32 overflow-hidden flex justify-center">
      <HeroAnimation />
      <div className="relative w-full max-w-5xl h-[120px] sm:h-[180px] md:h-[220px]">
        {/* Layer 3 - Back */}
        <Image
        id="hero-img1"
          src="/homepage/hero/l3.svg"
          alt="Goodness Naturally Shadow"
          fill
          className="object-contain translate-y-3 sm:translate-y-4"
          priority
        />
        {/* Layer 2 - Middle */}
        <Image
        id="hero-img2"
          src="/homepage/hero/l2.svg"
          alt="Goodness Naturally Outline"
          fill
          className="object-contain translate-y-1.5 sm:translate-y-2"
          priority
        />
        {/* Layer 1 - Front */}
        <Image
        id="hero-img3"
          src="/homepage/hero/l1.svg"
          alt="Goodness Naturally Text"
          fill
          className="object-contain"
          priority
        />
      </div>
    </section>
  );
}
