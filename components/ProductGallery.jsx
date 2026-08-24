"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="w-full aspect-[4/5] md:aspect-square bg-[#FDF8E6] rounded-3xl overflow-hidden relative shadow-sm border border-brown/5">
        <Image 
          src={images[activeIndex]} 
          alt="Product Image" 
          fill 
          className="object-contain p-8 drop-shadow-xl transition-opacity duration-300"
        />
        {/* Pagination Dots (Mobile) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex md:hidden gap-2">
          {images.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-2 h-2 rounded-full transition-colors ${idx === activeIndex ? "bg-brown" : "bg-brown/20"}`}
            ></div>
          ))}
        </div>
      </div>

      {/* Thumbnails (Desktop) */}
      <div className="hidden md:flex gap-4">
        {images.map((img, idx) => (
          <button 
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`relative w-20 h-20 bg-[#FDF8E6] rounded-xl overflow-hidden border-2 transition-colors ${idx === activeIndex ? "border-brown" : "border-transparent"} hover:border-brown/50`}
          >
            <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-contain p-2 drop-shadow-md" />
          </button>
        ))}
      </div>
    </div>
  );
}
