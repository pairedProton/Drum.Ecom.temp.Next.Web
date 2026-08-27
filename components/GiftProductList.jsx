"use client";

import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import api from "../utils/api";
import { Loader2 } from "lucide-react";

export default function GiftProductList() {
  const [activeTab, setActiveTab] = useState("COMBOS");
  const [products, setProducts] = useState({ COMBOS: [], "GIFT HAMPERS": [] });
  const [loading, setLoading] = useState(true);
  
  const tabs = ["COMBOS", "GIFT HAMPERS"];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch Combos
        const combosRes = await api.get('/combos');
        let combosData = combosRes.data?.data?.comboProducts || combosRes.data?.comboProducts || [];
        
        // Fetch Products for Deals (Gift Hampers)
        const productsRes = await api.get('/products?page=1&perPage=100');
        let rawProducts = productsRes.data?.data?.items || productsRes.data?.data || productsRes.data?.products || productsRes.data || [];
        if (rawProducts && !Array.isArray(rawProducts)) {
            rawProducts = rawProducts.items || rawProducts.products || rawProducts.data || [];
        }
        const fetchedProducts = Array.isArray(rawProducts) ? rawProducts : [];
        
        const deals = fetchedProducts.filter(product => {
          if (product.deal_of_the_day) return true;
          if (product.variants && Array.isArray(product.variants)) {
            return product.variants.some(v => v.deal_of_the_day);
          }
          return false;
        });

        setProducts({
          COMBOS: combosData.slice(0, 4),
          "GIFT HAMPERS": deals.slice(0, 4)
        });
      } catch (error) {
        console.error("Failed to fetch gift products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const activeProducts = products[activeTab] || [];

  return (
    <div className="flex flex-col items-center">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12 font-bold text-brown">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative pb-2 text-sm md:text-base tracking-wide transition-colors ${
              activeTab === tab ? "text-blue" : "hover:text-blue/70"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute left-0 right-0 -bottom-2 flex justify-center w-full">
                <svg width="40" height="8" viewBox="0 0 40 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 4C4.5 1 8.5 7 12 4C15.5 1 19.5 7 23 4C26.5 1 30.5 7 34 4C37.5 1 39 4 39 4" stroke="#F26B3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-8 min-h-[300px]">
        {loading ? (
           <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex justify-center items-center">
             <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
           </div>
        ) : activeProducts.length > 0 ? (
          activeProducts.map((product) => (
            <div key={product.id || product._id} className="animate-in fade-in zoom-in-95 duration-300 flex">
               <ProductCard 
                 id={product.id || product._id}
                 title={product.title || product.name}
                 category={product.category?.name || product.category || (activeTab === "COMBOS" ? "COMBO" : "GIFT")}
                 description={product.subtitle || product.description || ""}
                 price={product.selling_price || product.price || 0}
                 mrp={product.mrp || product.price || 0}
                 discount={product.discount || 0}
                 image={product.image || product.images?.[0]?.url || product.images?.[0] || null}
                 isBestSeller={product.isBestSeller}
                 badge={product.badge}
                 variants={product.variants}
                 size={product.size || product.quantity}
                 categoryColor={activeTab === "COMBOS" ? "text-blue" : "text-brown"} 
               />
            </div>
          ))
        ) : (
          <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex justify-center items-center text-brown/50 text-xl font-medium">
             No items found for {activeTab.toLowerCase()}.
          </div>
        )}
      </div>
    </div>
  );
}
