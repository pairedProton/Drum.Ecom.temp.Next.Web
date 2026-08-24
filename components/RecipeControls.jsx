"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function RecipeControls() {
  return (
    <div className="flex items-center gap-4">
      <a href="#" className="font-grandstander text-brown text-sm md:text-base font-bold border-b border-brown hover:text-red hover:border-red transition-colors mr-2">
        View All Recipe
      </a>
      <button 
        className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors" 
        onClick={() => console.log('Previous recipe')}
      >
        <ArrowLeft size={18} />
      </button>
      <button 
        className="w-10 h-10 rounded-full border border-[#F26B3A] text-[#F26B3A] flex items-center justify-center hover:bg-[#F26B3A] hover:text-white transition-colors" 
        onClick={() => console.log('Next recipe')}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
