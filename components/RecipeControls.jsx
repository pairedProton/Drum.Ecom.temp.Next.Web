"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RecipeControls({ onPrev, onNext }) {
  return (
    <div className="flex items-center gap-4">
      <Link href="/recipes" className="font-grandstander text-brown text-sm md:text-base font-bold border-b border-brown hover:text-red hover:border-red transition-colors mr-2">
        View All Recipe
      </Link>
      <button 
        className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors" 
        onClick={onPrev}
      >
        <ArrowLeft size={18} />
      </button>
      <button 
        className="w-10 h-10 rounded-full border border-[#F26B3A] text-[#F26B3A] flex items-center justify-center hover:bg-[#F26B3A] hover:text-white transition-colors" 
        onClick={onNext}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
