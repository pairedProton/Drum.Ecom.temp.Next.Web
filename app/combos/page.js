"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { ArrowLeft, Leaf, Ban, HeartHandshake, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import api from "../../utils/api";

export default function CombosPage() {
  const [combos, setCombos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortOption, setSortOption] = useState("Recommended");

  // Fetch combos
  useEffect(() => {
    const fetchCombos = async () => {
      setLoading(true);
      try {
        const endpoint = `/combos?page=${page}&perPage=20`;
        const res = await api.get(endpoint);
        
        // Drill down based on the provided JSON structure
        let rawData = res.data?.data?.comboProducts || res.data?.comboProducts || res.data?.data || [];
        
        if (rawData && !Array.isArray(rawData)) {
          rawData = rawData.comboProducts || rawData.data || [];
        }
        
        const fetchedCombos = Array.isArray(rawData) ? rawData : [];
        
        // Handle sorting on frontend
        let sorted = [...fetchedCombos];
        if (sortOption === "Price: Low to High") {
          sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
        } else if (sortOption === "Price: High to Low") {
          sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
        }

        if (page === 1) {
          setCombos(sorted);
        } else {
          setCombos(prev => [...prev, ...sorted]);
        }
        
        // Pagination logic
        const isLastPage = fetchedCombos.length < 20;
        setTotalPages(isLastPage ? page : page + 1);
      } catch (error) {
        console.error("Failed to fetch combos", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCombos();
  }, [page, sortOption]);

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
        {/* Title Section */}
        <div className="mb-8 text-center md:text-left">
          <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
            <Link href="/" className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors shrink-0">
              <ArrowLeft size={20} strokeWidth={1.5} />
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander capitalize">Packs & Combos</h1>
          </div>
          <p className="text-brown/80 md:text-lg mb-1 font-medium">
            Curated combinations of premium quality products for exceptional value and everyday nourishment.
          </p>
          <p className="text-brown/60 text-sm">Showing {combos.length} combos</p>
        </div>

        <div className="flex flex-col">
          {/* Sorting */}
          <div className="flex justify-end items-center gap-4 mb-6">
            <span className="text-brown font-medium text-sm">Sort By :</span>
            <select 
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setPage(1);
              }}
              className="border border-brown/20 bg-transparent rounded-lg px-4 py-2 text-brown font-medium text-sm focus:outline-none focus:border-brown w-48 cursor-pointer shadow-sm"
            >
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          {/* Grid */}
          {loading && page === 1 ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
            </div>
          ) : combos.length > 0 ? (
            <>
              {/* Without sidebar, grid can afford 4 columns on large screens */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
                {combos.map(combo => (
                  <ProductCard 
                    key={combo.id || combo._id}
                    id={combo.id || combo._id}
                    title={combo.name || combo.title}
                    category={"Combo"}
                    description={combo.subtitle || combo.description || ""}
                    price={combo.price || 0}
                    mrp={combo.mrp || 0}
                    size={combo.size}
                    image={combo.images?.[0]?.url || combo.fallback_images?.[0]?.url || null}
                    isBestSeller={combo.deal_of_the_day}
                  />
                ))}
              </div>

              {/* Pagination */}
              {page < totalPages && (
                <div className="flex justify-center mb-16">
                  <button 
                    onClick={() => setPage(p => p + 1)}
                    disabled={loading}
                    className="border border-brown text-brown px-8 py-3 rounded-full font-bold text-sm tracking-wide hover:bg-brown hover:text-white transition-colors flex items-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={18} /> : "SHOW MORE COMBOS"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-brown/50 text-xl font-medium mb-2">No combos found</div>
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-brown/10 mb-[-4rem]">
          <div className="flex flex-col items-center text-center gap-3">
            <Leaf size={32} className="text-brown/70" strokeWidth={1.5} />
            <div>
              <h4 className="font-bold text-brown text-lg">100% Natural</h4>
              <p className="text-brown/60 text-sm">from farm to shelf.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <Ban size={32} className="text-brown/70" strokeWidth={1.5} />
            <div>
              <h4 className="font-bold text-brown text-lg">No Chemicals</h4>
              <p className="text-brown/60 text-sm">zero synthetic fillers added here</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <HeartHandshake size={32} className="text-brown/70" strokeWidth={1.5} />
            <div>
              <h4 className="font-bold text-brown text-lg">Ethically Sourced</h4>
              <p className="text-brown/60 text-sm">fair partnerships with our farmers</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}