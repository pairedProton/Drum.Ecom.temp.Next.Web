"use client";
import { useState } from "react";
import { CupSoda, Utensils, Smile } from "lucide-react";

export default function ProductInfoTabs({ howToUse, keyIngredients, faqs }) {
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
            <div className="animate-in fade-in duration-500 prose-custom prose-white">
              {howToUse ? (
                <div dangerouslySetInnerHTML={{ __html: howToUse }} />
              ) : (
                <p className="text-white/70 italic">No usage instructions provided.</p>
              )}
            </div>
          )}

          {activeTab === "key_ingredients" && (
            <div className="animate-in fade-in duration-500 prose-custom prose-white">
              {keyIngredients ? (
                <div dangerouslySetInnerHTML={{ __html: keyIngredients }} />
              ) : (
                <p className="text-white/70 italic">No key ingredients information provided.</p>
              )}
            </div>
          )}

          {activeTab === "faq" && (
            <div className="animate-in fade-in duration-500">
              <h3 className="text-[#FCE979] text-xl font-bold mb-8">Frequently Asked Questions</h3>
              
              <div className="space-y-6">
                {faqs && faqs.length > 0 ? (
                  faqs.map((faq, idx) => (
                    <div key={faq.id || idx} className="border-b border-white/10 pb-6">
                      <h4 className="font-bold text-white mb-2">{faq.question}</h4>
                      <p className="text-white/70 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-white/70 italic">No FAQs available.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
