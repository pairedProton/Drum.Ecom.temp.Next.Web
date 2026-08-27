"use client";
import { X, Share2, Plus } from "lucide-react";
import RecipeModalAnimation from "./RecipeModalAnimation";

function ShopIngredientCard({ title, role }) {
  return (
    <div className="bg-yellow rounded-xl p-3 px-4 flex justify-between items-center shadow-sm w-full">
      <div>
        <h4 className="font-bold text-brown text-base">{title}</h4>
        <p className="text-xs text-brown/60 mt-0.5 capitalize">{role}</p>
      </div>
      <button className="w-10 h-10 bg-brown rounded-xl flex items-center justify-center text-white hover:bg-brown/90 transition-colors shadow-sm shrink-0">
        <Plus size={20} />
      </button>
    </div>
  );
}

export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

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
              {recipe.name}
            </h2>
            <button onClick={onClose} className="text-brown hover:text-red transition-colors p-2 -mr-2">
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>
          
          {/* Tags */}
          <div className="flex gap-2 mb-8 flex-wrap">
            <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">{recipe.mealType}</span>
            <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full">{recipe.totalTimeMinutes} Mins</span>
            <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full">Serves {recipe.serves}</span>
          </div>

          {/* INGREDIENTS */}
          <div className="mb-8">
            <h3 className="font-bold text-brown tracking-wide mb-4 text-sm md:text-base uppercase">INGREDIENTS</h3>
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 text-sm text-brown/80 leading-relaxed">
              {/* Split ingredients into two columns */}
              <ul className="list-disc pl-4 space-y-1 w-full md:w-1/2">
                {recipe.ingredients.slice(0, Math.ceil(recipe.ingredients.length / 2)).map((ing, idx) => (
                  <li key={idx}>
                    {ing.quantity && `${ing.quantity} ${ing.unit} `}
                    {ing.productId ? (
                      <span className="font-bold">{ing.name}</span>
                    ) : (
                      <span>{ing.name}{ing.unit !== 'to taste' ? '' : ' — to taste'}</span>
                    )}
                  </li>
                ))}
              </ul>
              <ul className="list-disc pl-4 space-y-1 w-full md:w-1/2">
                {recipe.ingredients.slice(Math.ceil(recipe.ingredients.length / 2)).map((ing, idx) => (
                  <li key={idx}>
                    {ing.quantity && `${ing.quantity} ${ing.unit} `}
                    {ing.productId ? (
                      <span className="font-bold">{ing.name}</span>
                    ) : (
                      <span>{ing.name}{ing.unit !== 'to taste' ? '' : ' — to taste'}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* PREPARATION */}
          <div className="mb-10">
            <h3 className="font-bold text-brown tracking-wide mb-4 text-sm md:text-base uppercase">PREPARATION</h3>
            <ol className="list-decimal pl-4 space-y-2 text-sm text-brown/80 leading-relaxed">
              {recipe.preparation.map((step) => (
                <li key={step.step}>{step.instruction}</li>
              ))}
            </ol>
          </div>

          {/* SHOP THE INGREDIENTS */}
          {recipe.shopProducts && recipe.shopProducts.length > 0 && (
            <div>
              <h3 className="font-bold text-brown tracking-wide mb-4 text-sm md:text-base uppercase">SHOP THE INGREDIENTS</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recipe.shopProducts.map((product, idx) => (
                  <ShopIngredientCard 
                    key={product.productId || idx} 
                    title={product.name} 
                    role={product.role} 
                  />
                ))}
              </div>
            </div>
          )}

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
