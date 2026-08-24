"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

const allProducts = [
  // COMBOS
  { id: 101, category: "PANTRY", title: "Hibiscus Tea", description: "Helps in Weight Loss", price: 349.00, mrp: 449.00, discount: 12, isBestSeller: true, image: "/products/images/cashews.png", tab: "COMBOS" },
  { id: 102, category: "PANTRY", title: "Hibiscus Tea", description: "Helps in Weight Loss", price: 349.00, mrp: 449.00, discount: 12, isBestSeller: true, image: "/products/images/pista.png", tab: "COMBOS" },
  { id: 103, category: "PANTRY", title: "Hibiscus Tea", description: "Helps in Weight Loss", price: 349.00, mrp: 449.00, discount: 12, isBestSeller: true, image: "/products/images/raisins.png", tab: "COMBOS" },
  { id: 104, category: "PANTRY", title: "Hibiscus Tea", description: "Helps in Weight Loss", price: 349.00, mrp: 449.00, discount: 12, isBestSeller: true, image: "/products/images/cashews.png", tab: "COMBOS" },
  
  // GIFT HAMPERS
  { id: 201, category: "GIFT", title: "Premium Hamper", description: "Luxury gift box", price: 599.00, mrp: 799.00, discount: 25, isBestSeller: true, image: "/products/images/pista.png", tab: "GIFT HAMPERS" },
  { id: 202, category: "GIFT", title: "Wellness Hamper", description: "Health first", price: 599.00, mrp: 799.00, discount: 25, isBestSeller: true, image: "/products/images/raisins.png", tab: "GIFT HAMPERS" },
  { id: 203, category: "GIFT", title: "Festive Hamper", description: "Celebration box", price: 599.00, mrp: 799.00, discount: 25, isBestSeller: true, image: "/products/images/cashews.png", tab: "GIFT HAMPERS" },
  { id: 204, category: "GIFT", title: "Corporate Hamper", description: "Perfect for gifting", price: 599.00, mrp: 799.00, discount: 25, isBestSeller: true, image: "/products/images/pista.png", tab: "GIFT HAMPERS" },

  // DIWALI GIFTING
  { id: 301, category: "FESTIVE", title: "Diwali Special", description: "Festival of lights", price: 899.00, mrp: 1199.00, discount: 25, isBestSeller: true, image: "/products/images/raisins.png", tab: "DIWALI GIFTING" },
  { id: 302, category: "FESTIVE", title: "Sweet & Savory", description: "Perfect balance", price: 899.00, mrp: 1199.00, discount: 25, isBestSeller: true, image: "/products/images/cashews.png", tab: "DIWALI GIFTING" },
  { id: 303, category: "FESTIVE", title: "Nutty Delight", description: "Premium nuts", price: 899.00, mrp: 1199.00, discount: 25, isBestSeller: true, image: "/products/images/pista.png", tab: "DIWALI GIFTING" },
  { id: 304, category: "FESTIVE", title: "Grand Celebration", description: "Ultimate gift", price: 899.00, mrp: 1199.00, discount: 25, isBestSeller: true, image: "/products/images/raisins.png", tab: "DIWALI GIFTING" },
];

export default function GiftProductList() {
  const [activeTab, setActiveTab] = useState("COMBOS");
  const tabs = ["COMBOS", "GIFT HAMPERS", "DIWALI GIFTING"];

  const filteredProducts = allProducts.filter(p => p.tab === activeTab);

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="animate-in fade-in zoom-in-95 duration-300">
            <ProductCard {...product} categoryColor={activeTab === "COMBOS" ? "text-blue" : "text-brown"} />
          </div>
        ))}
      </div>
    </div>
  );
}
