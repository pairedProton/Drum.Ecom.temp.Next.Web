"use client";
import { Plus } from "lucide-react";
import { useState } from "react";
import RecipeModal from "./RecipeModal";

export function AddToCartMini() {
  return (
    <button 
      className="w-10 h-10 bg-[#64422D] rounded-xl flex items-center justify-center text-white hover:bg-[#64422D]/90 transition-colors shadow-sm shrink-0" 
      onClick={() => console.log('Added ingredient to cart')}
    >
      <Plus size={20} />
    </button>
  );
}

export function ViewRecipesBtn({ recipe }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        className="bg-blue hover:bg-blue/90 text-white font-bold py-3 px-8 rounded-full text-sm tracking-wide transition-colors" 
        onClick={() => setIsOpen(true)}
      >
        VIEW FULL RECIPES
      </button>
      
      {isOpen && <RecipeModal recipe={recipe} onClose={() => setIsOpen(false)} />}
    </>
  );
}
