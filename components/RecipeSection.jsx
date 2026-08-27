"use client";
import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import RecipeAnimation from "./RecipeAnimation";
import RecipeVideo from "./RecipeVideo";
import { AddToCartMini, ViewRecipesBtn } from "./RecipeButtons";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RecipeSection() {
  const [recipes, setRecipes] = useState([]);
  const swiperRef = useRef(null);

  useEffect(() => {
    fetch("/commons/recipe.json")
      .then((res) => res.json())
      .then((data) => {
        const active = (data.recipes || []).filter((r) => r.isActive);
        active.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
        setRecipes(active);
      })
      .catch((err) => console.error("Failed to load recipes", err));
  }, []);

  if (recipes.length === 0) return null;

  return (
    <section className="bg-yellow w-full py-24 relative overflow-hidden z-10">
      <RecipeAnimation />
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 relative z-20">
          <div className="text-center md:text-left">
            <h2 id="recipe-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown font-grandstander mb-4">
              From Our Pantry to Your Plate
            </h2>
            <p id="recipe-subtitle" className="text-brown/80 font-medium max-w-2xl text-base md:text-lg">
              Delicious, wholesome recipes featuring your favourite Taurus Naturals ingredients.
            </p>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center gap-4">
            <Link href="/recipes" className="font-grandstander text-brown text-sm md:text-base font-bold border-b border-brown hover:text-red hover:border-red transition-colors mr-2">
              View All Recipe
            </Link>
            <button 
              className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors" 
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              className="w-10 h-10 rounded-full border border-[#F26B3A] text-[#F26B3A] flex items-center justify-center hover:bg-[#F26B3A] hover:text-white transition-colors" 
              onClick={() => swiperRef.current?.slideNext()}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Recipe Swiper */}
        <div className="relative w-full max-w-5xl mx-auto mt-16 min-h-[500px]">
          {/* Background SVG */}
          <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center pointer-events-none">
            <img src="/homepage/recipe/curved-triangle.svg" className="absolute w-[120%] h-[120%] object-contain object-center scale-110" alt="Background Element" />
          </div>

          <Swiper
            modules={[Navigation]}
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            slidesPerView={1}
            loop={true}
            speed={600}
            className="relative z-10"
          >
            {recipes.map((recipe) => (
              <SwiperSlide key={recipe.id}>
                <div className="flex flex-col md:flex-row items-center justify-center p-6 md:p-12 gap-8 lg:gap-16">
                  
                  {/* Left: Video */}
                  <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                    <RecipeVideo videoUrl={recipe.video?.url} />
                  </div>

                  {/* Right: Recipe Info */}
                  <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-20 bg-[#FDF8E6]/80 md:bg-transparent p-6 rounded-3xl md:p-0 backdrop-blur-sm md:backdrop-blur-none">
                    {/* Tags */}
                    <div className="flex gap-2 mb-4 flex-wrap">
                      <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">{recipe.mealType}</span>
                      <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full">{recipe.totalTimeMinutes} Mins</span>
                    </div>
                    
                    <h3 className="text-4xl lg:text-5xl font-bold text-brown font-grandstander mb-4">
                      {recipe.name}
                    </h3>
                    
                    <p className="text-brown/80 text-sm md:text-base font-medium max-w-md mb-8">
                      {recipe.subtitle}. {recipe.description}
                    </p>

                    {/* Shop Products */}
                    <div className="w-full max-w-sm flex flex-col gap-3 mb-8">
                      {recipe.shopProducts?.map((product, idx) => (
                        <div key={product.productId || idx} className="bg-[#FFFDF4] rounded-xl p-3 px-4 flex justify-between items-center shadow-sm">
                          <div>
                            <h4 className="font-bold text-brown text-base">{product.name}</h4>
                            <p className="text-xs text-brown/60 mt-0.5 capitalize">{product.role}</p>
                          </div>
                          <AddToCartMini />
                        </div>
                      ))}
                    </div>

                    <ViewRecipesBtn recipe={recipe} />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>

      {/* Sitting Bull SVG */}
      <div id="recipe-bull" className="absolute bottom-[-10px] right-0 md:right-[5%] lg:right-[10%] w-32 md:w-48 lg:w-56 z-30">
        <img 
          src="/homepage/recipe/bullrecipe.svg" 
          alt="Bull Recipe" 
          className="w-full h-auto drop-shadow-xl"
        />
      </div>
    </section>
  );
}
