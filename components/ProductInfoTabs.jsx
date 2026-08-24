"use client";
import { useState } from "react";
import { CupSoda, Utensils, Smile } from "lucide-react";

export default function ProductInfoTabs() {
  const [activeTab, setActiveTab] = useState("how_to_use");

  return (
    <section className="bg-[#64422D] w-full py-16 md:py-24 relative z-10 text-white font-poppins">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16 border-b border-white/10 pb-4">
          <button 
            onClick={() => setActiveTab("how_to_use")}
            className={`font-bold text-sm tracking-widest uppercase relative pb-4 transition-colors ${activeTab === "how_to_use" ? "text-[#FCE979]" : "text-white/60 hover:text-white"}`}
          >
            HOW TO USE
            {activeTab === "how_to_use" && (
              <svg width="60" height="10" viewBox="0 0 60 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[#FCE979]">
                <path d="M1 5C1 5 6 9 13.5 9C21 9 26 1 33.5 1C41 1 47 9 53 9C59 9 59 5 59 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
          
          <button 
            onClick={() => setActiveTab("key_ingredients")}
            className={`font-bold text-sm tracking-widest uppercase relative pb-4 transition-colors ${activeTab === "key_ingredients" ? "text-[#FCE979]" : "text-white/60 hover:text-white"}`}
          >
            KEY INGREDIENTS
            {activeTab === "key_ingredients" && (
              <svg width="60" height="10" viewBox="0 0 60 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[#FCE979]">
                <path d="M1 5C1 5 6 9 13.5 9C21 9 26 1 33.5 1C41 1 47 9 53 9C59 9 59 5 59 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
          
          <button 
            onClick={() => setActiveTab("faq")}
            className={`font-bold text-sm tracking-widest uppercase relative pb-4 transition-colors ${activeTab === "faq" ? "text-[#FCE979]" : "text-white/60 hover:text-white"}`}
          >
            FAQ
            {activeTab === "faq" && (
              <svg width="60" height="10" viewBox="0 0 60 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[#FCE979]">
                <path d="M1 5C1 5 6 9 13.5 9C21 9 26 1 33.5 1C41 1 47 9 53 9C59 9 59 5 59 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="max-w-[1000px] mx-auto min-h-[300px]">
          {activeTab === "how_to_use" && (
            <div className="animate-in fade-in duration-500">
              <h3 className="text-[#FCE979] text-xl font-bold mb-4">Ancient Wisdom, Modern Efficacy</h3>
              <p className="text-white/90 leading-relaxed mb-4 text-sm md:text-base">
                Our Ashwagandha Wellness Blend is meticulously crafted following traditional Ayurvedic principles, utilizing only the most potent KSM-66 organic root extract. This grounding formula is designed to help your body manage stress while fostering a resilient immune system.
              </p>
              <p className="text-white/90 leading-relaxed mb-10 text-sm md:text-base">
                We believe in full transparency. Every batch is third-party tested for purity, ensuring you receive only the cleanest, most effective organic sourcing without any synthetic additives or fillers. It's the apothecary experience, reimagined for your daily ritual.
              </p>

              <h3 className="text-[#FCE979] text-xl font-bold mb-6">How to Use</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                <div>
                  <span className="text-[#FCE979]/60 text-sm mb-2 block">01</span>
                  <h4 className="text-white font-bold tracking-wide flex items-center gap-2 mb-3">
                    <CupSoda size={20} strokeWidth={2} /> MIX
                  </h4>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Add one teaspoon to your favorite warm milk or plant-based alternative.
                  </p>
                </div>
                <div>
                  <span className="text-[#FCE979]/60 text-sm mb-2 block">02</span>
                  <h4 className="text-white font-bold tracking-wide flex items-center gap-2 mb-3">
                    <Utensils size={20} strokeWidth={2} /> STIR
                  </h4>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Whisk or froth until the blend is fully incorporated and a light foam forms.
                  </p>
                </div>
                <div>
                  <span className="text-[#FCE979]/60 text-sm mb-2 block">03</span>
                  <h4 className="text-white font-bold tracking-wide flex items-center gap-2 mb-3">
                    <Smile size={20} strokeWidth={2} /> ENJOY
                  </h4>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Sip slowly. Best enjoyed in the morning for focus or evening for relaxation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "key_ingredients" && (
            <div className="animate-in fade-in duration-500">
              <h3 className="text-[#FCE979] text-xl font-bold mb-4">Our Core Ingredients</h3>
              <p className="text-white/90 leading-relaxed mb-8 text-sm md:text-base">
                Nature's finest elements, organically cultivated and carefully selected to bring you unmatched purity and wellness benefits in every scoop.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#FCE979] mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Premium KSM-66 Ashwagandha</h4>
                    <p className="text-white/70 text-sm">The highest concentration, highly bioavailable full-spectrum root extract. Adaptogenic properties help combat physical and mental stress.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#FCE979] mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Organic Cardamom</h4>
                    <p className="text-white/70 text-sm">Provides a subtle, warming flavor profile while traditionally aiding in digestion and respiratory health.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#FCE979] mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Himalayan Pink Salt</h4>
                    <p className="text-white/70 text-sm">Just a pinch to balance the earthy tones and replenish essential trace minerals.</p>
                  </div>
                </li>
              </ul>
            </div>
          )}

          {activeTab === "faq" && (
            <div className="animate-in fade-in duration-500">
              <h3 className="text-[#FCE979] text-xl font-bold mb-8">Frequently Asked Questions</h3>
              
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-6">
                  <h4 className="font-bold text-white mb-2">Is this product safe for daily consumption?</h4>
                  <p className="text-white/70 text-sm leading-relaxed">Yes, absolutely! Our organic products are designed for daily use as part of a balanced diet. However, if you are pregnant, nursing, or have a medical condition, please consult your physician first.</p>
                </div>
                <div className="border-b border-white/10 pb-6">
                  <h4 className="font-bold text-white mb-2">How should I store this product?</h4>
                  <p className="text-white/70 text-sm leading-relaxed">Store in a cool, dry place away from direct sunlight. Ensure the ziplock seal is tightly closed after each use to maintain maximum freshness.</p>
                </div>
                <div className="pb-2">
                  <h4 className="font-bold text-white mb-2">Are your ingredients certified organic?</h4>
                  <p className="text-white/70 text-sm leading-relaxed">Yes. We pride ourselves on sourcing 100% certified organic ingredients directly from trusted farming communities across India.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
