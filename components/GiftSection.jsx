import GiftProductList from "./GiftProductList";
import GiftSectionAnimation from "./GiftSectionAnimation";

export default function GiftSection() {
  return (
    <section className="bg-background w-full py-24 relative z-10">
      <GiftSectionAnimation />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 id="gift-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown font-grandstander mb-4">
            Gift Goodness, Naturally
          </h2>
          <p id="gift-subtitle" className="text-brown/80 font-medium max-w-3xl mx-auto text-base md:text-lg">
            Thoughtfully curated gift packs and wholesome combos, crafted to make every celebration more meaningful.
          </p>
        </div>
        
        <GiftProductList />
        
        {/* Bottom controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6 px-4">
          {/* Progress bar / Dots indicator */}
          <div className="flex gap-2 w-full md:w-64 h-1 bg-brown/20 rounded-full overflow-hidden">
            <div className="h-full bg-brown w-[15%] rounded-full"></div>
          </div>
          
          <a href="#" className="font-grandstander text-brown text-lg font-bold border-b-2 border-brown hover:text-red hover:border-red transition-colors">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
