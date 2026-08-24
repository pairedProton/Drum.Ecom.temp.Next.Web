import RecipeAnimation from "./RecipeAnimation";
import RecipeControls from "./RecipeControls";
import RecipeVideo from "./RecipeVideo";
import { AddToCartMini, ViewRecipesBtn } from "./RecipeButtons";

export default function RecipeSection() {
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
          
          <RecipeControls />
        </div>

        {/* Recipe Card Block */}
        <div className="relative w-full max-w-5xl mx-auto mt-16 min-h-[500px]">
          {/* Background SVG */}
          <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center">
             <img src="/homepage/recipe/curved-triangle.svg" className="absolute w-[120%] h-[120%] object-contain object-center scale-110" alt="Background Element" />
          </div>
          
          {/* Content Wrapper */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 gap-8 lg:gap-16">
            
            {/* Left: Video */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <RecipeVideo />
            </div>

            {/* Right: Recipe Info */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-20 bg-[#FDF8E6]/80 md:bg-transparent p-6 rounded-3xl md:p-0 backdrop-blur-sm md:backdrop-blur-none">
              {/* Tags */}
              <div className="flex gap-2 mb-4">
                <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">BREAKFAST</span>
                <span className="bg-orange text-white text-[10px] font-bold px-3 py-1 rounded-full">10 Mins</span>
              </div>
              
              <h3 className="text-4xl lg:text-5xl font-bold text-brown font-grandstander mb-4">
                Cornflakes Upma
              </h3>
              
              <p className="text-brown/80 text-sm md:text-base font-medium max-w-md mb-8">
                Crunchy, colourful & quick! A wholesome twist on your everyday breakfast.
              </p>

              {/* Ingredients */}
              <div className="w-full max-w-sm flex flex-col gap-3 mb-8">
                {/* Ingredient 1 */}
                <div className="bg-[#FFFDF4] rounded-xl p-3 px-4 flex justify-between items-center shadow-sm">
                  <div>
                    <h4 className="font-bold text-brown text-base">Corn Flex</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold text-brown text-sm">₹ 349.00</span>
                      <span className="text-xs text-brown/50 line-through">₹ 449.00</span>
                      <span className="text-[10px] font-bold text-brown">(12% OFF)</span>
                    </div>
                  </div>
                  <AddToCartMini />
                </div>
                {/* Ingredient 2 */}
                <div className="bg-[#FFFDF4] rounded-xl p-3 px-4 flex justify-between items-center shadow-sm">
                  <div>
                    <h4 className="font-bold text-brown text-base">Corn Flex</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold text-brown text-sm">₹ 349.00</span>
                      <span className="text-xs text-brown/50 line-through">₹ 449.00</span>
                      <span className="text-[10px] font-bold text-brown">(12% OFF)</span>
                    </div>
                  </div>
                  <AddToCartMini />
                </div>
              </div>

              <ViewRecipesBtn />
            </div>
          </div>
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
