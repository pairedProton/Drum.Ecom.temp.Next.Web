"use client";
import { X, Share2, Plus } from "lucide-react";
import RecipeModalAnimation from "./RecipeModalAnimation";

function ShopIngredientCard({ title, price, mrp, discount }) {
  return (
    <div className="bg-yellow rounded-xl p-3 px-4 flex justify-between items-center shadow-sm w-full">
      <div>
        <h4 className="font-bold text-brown text-base">{title}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-bold text-brown text-sm">₹ {price.toFixed(2)}</span>
          <span className="text-xs text-brown/50 line-through">₹ {mrp.toFixed(2)}</span>
          <span className="text-[10px] font-bold text-brown">({discount}% OFF)</span>
        </div>
      </div>
      <button className="w-10 h-10 bg-brown rounded-xl flex items-center justify-center text-white hover:bg-brown/90 transition-colors shadow-sm shrink-0">
        <Plus size={20} />
      </button>
    </div>
  );
}

export default function RecipeModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[999] flex justify-end font-sans">
      <RecipeModalAnimation />
      
      {/* Backdrop */}
      <div id="recipe-modal-backdrop" className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div id="recipe-modal-content" className="relative w-full max-w-2xl bg-[#FFFDF4] h-full shadow-2xl flex flex-col z-10">
        
        {/* Header (Scrollable with content) */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 pb-32">
          
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#134D43] font-grandstander">
              Cornflakes Upma
            </h2>
            <button onClick={onClose} className="text-brown hover:text-red transition-colors p-2 -mr-2">
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>
          
          {/* Tags */}
          <div className="flex gap-2 mb-8">
            <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">BREAKFAST</span>
            <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full">10 Mins</span>
            <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full">Serves 2</span>
          </div>

          {/* INGREDIENTS */}
          <div className="mb-8">
            <h3 className="font-bold text-brown tracking-wide mb-4 text-sm md:text-base uppercase">INGREDIENTS</h3>
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 text-sm text-brown/80 leading-relaxed">
              <ul className="list-disc pl-4 space-y-1 w-full md:w-1/2">
                <li>2 cups <span className="font-bold">Taurus Naturals cornflakes</span></li>
                <li>1 medium onion, finely chopped</li>
                <li>1 green chilli, finely chopped</li>
                <li>½ cup mixed vegetables — carrot, peas, capsicum</li>
                <li>1 tsp mustard seeds</li>
                <li>½ tsp cumin seeds</li>
                <li>1 sprig curry leaves</li>
              </ul>
              <ul className="list-disc pl-4 space-y-1 w-full md:w-1/2">
                <li>1-2 tbsp peanuts</li>
                <li>¼ tsp turmeric powder</li>
                <li>Salt to taste</li>
                <li>1 tbsp oil</li>
                <li>1 tbsp coriander, chopped</li>
                <li>1 tsp lemon juice</li>
                <li><span className="font-bold">Taurus Naturals seeds</span> or nuts for an extra crunch.</li>
              </ul>
            </div>
          </div>

          {/* PREPARATION */}
          <div className="mb-10">
            <h3 className="font-bold text-brown tracking-wide mb-4 text-sm md:text-base uppercase">PREPARATION</h3>
            <ol className="list-decimal pl-4 space-y-2 text-sm text-brown/80 leading-relaxed">
              <li>Prep the ingredients - Chop the onion, green chilli and vegetables. Keep all the ingredients ready.</li>
              <li>Prepare the cornflakes - Lightly rinse the cornflakes and drain immediately. Set aside.</li>
              <li>Make the tempering - Heat oil in a pan. Add mustard seeds and cumin seeds. Once they splutter, add curry leaves and peanuts.</li>
              <li>Sauté the vegetables - Add onion and green chilli. Sauté until the onion turns translucent. Add the vegetables and cook until slightly tender.</li>
              <li>Add spices - Add turmeric and salt. Mix well.</li>
              <li>Bring it together - Add the prepared cornflakes and gently mix everything together. Cook for 2-3 minutes.</li>
              <li>Finish & serve - Switch off the heat. Add lemon juice, a handful of your favourite seeds or nuts, and fresh coriander. Give it a gentle mix.</li>
            </ol>
          </div>

          {/* SHOP THE INGREDIENTS */}
          <div>
            <h3 className="font-bold text-brown tracking-wide mb-4 text-sm md:text-base uppercase">SHOP THE INGREDIENTS</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ShopIngredientCard title="Corn Flex" price={349.0} mrp={449.0} discount={12} />
              <ShopIngredientCard title="Seed" price={349.0} mrp={449.0} discount={12} />
              <ShopIngredientCard title="Nuts" price={349.0} mrp={449.0} discount={12} />
            </div>
          </div>

        </div>

        {/* Footer Actions (Sticky) */}
        <div className="absolute bottom-0 left-0 w-full bg-[#FFFDF4] p-6 border-t border-brown/10 flex flex-wrap items-center gap-4 z-20">
          <button className="bg-blue hover:bg-blue/90 text-white font-bold py-3 px-6 rounded-full text-sm tracking-wide transition-colors">
            EXPLORE MORE RECIPES
          </button>
          <button className="border border-brown hover:bg-brown/5 text-brown font-bold py-3 px-6 rounded-full text-sm tracking-wide transition-colors">
            SHARE YOUR RECIPES
          </button>
          <button className="text-brown hover:text-red transition-colors ml-auto p-2">
            <Share2 size={24} />
          </button>
        </div>

      </div>
    </div>
  );
}
