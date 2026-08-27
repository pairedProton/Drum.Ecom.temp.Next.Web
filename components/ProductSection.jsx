"use client";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { useState, useEffect } from "react";
import api from "../utils/api";
import { Loader2 } from "lucide-react";
import Link from "next/link";

export default function ProductSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await api.get('/products?page=1&perPage=100');
        let rawData = res.data?.data || res.data?.products || res.data;
        if (rawData && !Array.isArray(rawData)) {
          rawData = rawData.products || rawData.items || rawData.data || [];
        }
        
        const fetchedProducts = Array.isArray(rawData) ? rawData : [];

        // Filter for Deal of the Day
        const deals = fetchedProducts.filter(product => {
          if (product.deal_of_the_day) return true;
          if (product.variants && Array.isArray(product.variants)) {
            return product.variants.some(v => v.deal_of_the_day);
          }
          return false;
        });

        // Get up to 4 for the homepage section
        setProducts(deals.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch deals", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  return (
    <section className="bg-yellow relative w-full pb-24">
      {/* Background Bull Image */}
      <div className="absolute right-0 top-0 w-32 sm:w-48 md:w-64 h-full pointer-events-none overflow-hidden z-0 hidden md:block">
        <Image
          src="/homepage/hero/bull.svg"
          alt="Taurus Bull"
          width={300}
          height={300}
          className="absolute right-[-40px] top-10 object-contain z-20  "
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-12">
          <p className="font-grandstander text-brown text-xl md:text-2xl">Deal of the Day</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {products.map((product) => (
              <ProductCard 
                key={product.id || product._id}
                id={product.id || product._id}
                title={product.title || product.name}
                category={product.category?.name || product.category || "Product"}
                description={product.subtitle || product.description || ""}
                price={product.selling_price || product.price || 0}
                mrp={product.mrp || product.price || 0}
                discount={product.discount || 0}
                image={product.image || product.images?.[0] || null}
                isBestSeller={product.isBestSeller}
                badge={product.badge}
                variants={product.variants}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-brown/50 text-xl font-medium mb-2">No deals found today</div>
          </div>
        )}

        {/* Bottom controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6">
          {/* Progress bar / Dots indicator */}
          <div className="flex gap-2 w-full md:w-64 h-1.5 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full bg-brown w-1/4 rounded-full"></div>
          </div>
          
          <Link href="/deals" className="font-grandstander text-brown text-lg font-bold border-b border-brown hover:text-red hover:border-red transition-colors">
            View All Deals
          </Link>
        </div>
      </div>
    </section>
  );
}
