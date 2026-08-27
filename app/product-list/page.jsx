"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { ArrowLeft, SlidersHorizontal, Leaf, Ban, HeartHandshake, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import api from "../../utils/api";

function ProductListContent() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const urlSubcategory = searchParams.get("subcategory");

  const { categories: reduxCategories } = useSelector((state) => state.public);
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [sortOption, setSortOption] = useState("Recommended");
  
  // Accordion state for sidebar
  const [expandedCategories, setExpandedCategories] = useState({});

  // Initialize selected categories from URL
  useEffect(() => {
    if (reduxCategories.length > 0) {
      let initialIds = [];
      let expanded = {};
      reduxCategories.forEach(mainCat => {
        const mainCatMatch = urlCategory && (mainCat.slug === urlCategory || mainCat.name.toLowerCase().replace(/ /g, '-') === urlCategory);
        if (mainCatMatch) {
          initialIds.push(mainCat.id || mainCat._id);
          expanded[mainCat.id || mainCat._id] = true;
        }

        if (mainCat.categories) {
          mainCat.categories.forEach(sub => {
            const subMatch = urlSubcategory && (sub.slug === urlSubcategory || (sub.name || sub).toLowerCase().replace(/ /g, '-') === urlSubcategory);
            if (subMatch) {
              initialIds.push(sub.id || sub._id);
              expanded[mainCat.id || mainCat._id] = true; // Expand parent if sub is selected
            }
          });
        }
      });
      setSelectedCategoryIds(initialIds);
      setExpandedCategories(expanded);
    }
  }, [urlCategory, urlSubcategory, reduxCategories]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let endpoint = `/products?page=${page}&perPage=20`;
        let params = {};
        
        /* 
        // Commented out as requested since the API doesn't support category filtering yet
        if (selectedCategoryIds.length > 0) {
          endpoint = `/products/filter`;
          params = { categoryId: selectedCategoryIds.join(','), page, perPage: 20 };
        }
        */

        const res = await api.get(endpoint, { params });
        let rawData = res.data?.data || res.data?.products || res.data;
        
        // If rawData is an object (e.g., pagination object) and has a nested array
        if (rawData && !Array.isArray(rawData)) {
          rawData = rawData.products || rawData.items || rawData.data || [];
        }
        
        const fetchedProducts = Array.isArray(rawData) ? rawData : [];
        
        // Handle sorting on frontend if API doesn't support it natively in this generic way
        let sorted = [...fetchedProducts];
        if (sortOption === "Price: Low to High") {
          sorted.sort((a, b) => (a.selling_price || a.price || 0) - (b.selling_price || b.price || 0));
        } else if (sortOption === "Price: High to Low") {
          sorted.sort((a, b) => (b.selling_price || b.price || 0) - (a.selling_price || a.price || 0));
        }

        if (page === 1) {
          setProducts(sorted);
        } else {
          setProducts(prev => [...prev, ...sorted]);
        }
        
        // Pagination logic: if we received fewer products than requested, it's the last page
        const isLastPage = fetchedProducts.length < 20;
        setTotalPages(isLastPage ? page : page + 1);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, sortOption]); // Removed selectedCategoryIds from dependencies for now

  const toggleCategory = (id) => {
    setSelectedCategoryIds(prev => 
      prev.includes(id) ? prev.filter(catId => catId !== id) : [...prev, id]
    );
    setPage(1); // Reset page on filter change
  };

  const toggleAccordion = (id) => {
    setExpandedCategories(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const categoryTitle = urlCategory ? urlCategory.replace(/-/g, ' ') : "All Products";

  return (
    <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
      {/* Title Section */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/" className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors shrink-0">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander capitalize">{categoryTitle}</h1>
        </div>
        <p className="text-brown/80 md:text-lg mb-1 font-medium">
          Discover premium-quality products, carefully sourced for exceptional taste, freshness, and everyday nourishment.
        </p>
        <p className="text-brown/60 text-sm">Showing {products.length} products</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        {/* <aside className="w-full lg:w-1/4 shrink-0">
          <div className="bg-[#FDF8E6] p-6 rounded-2xl border border-brown/10 shadow-sm sticky top-24">
            <div className="flex items-center gap-2 mb-6 text-brown font-bold text-lg">
              <SlidersHorizontal size={20} />
              Filters
            </div>

            <div className="flex flex-col gap-4">
              {reduxCategories.map((mainCat) => {
                const mainCatId = mainCat.id || mainCat._id;
                const isExpanded = expandedCategories[mainCatId];
                
                return (
                  <div key={mainCatId} className="border-b border-brown/10 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between group cursor-pointer" onClick={() => toggleAccordion(mainCatId)}>
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox"
                          checked={selectedCategoryIds.includes(mainCatId)}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleCategory(mainCatId);
                          }}
                          className="w-4 h-4 rounded border-brown/30 text-[#F26B3A] focus:ring-[#F26B3A] cursor-pointer"
                        />
                        <span className="font-semibold text-brown group-hover:text-[#F26B3A] transition-colors">{mainCat.name}</span>
                      </div>
                      {mainCat.categories && mainCat.categories.length > 0 && (
                        <button className="text-brown/50 group-hover:text-[#F26B3A]">
                          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      )}
                    </div>

                    {isExpanded && mainCat.categories && (
                      <div className="flex flex-col gap-2 mt-3 ml-7">
                        {mainCat.categories.map((subCat) => {
                          const subCatId = subCat.id || subCat._id;
                          return (
                            <label key={subCatId} className="flex items-center gap-3 cursor-pointer group">
                              <input 
                                type="checkbox"
                                checked={selectedCategoryIds.includes(subCatId)}
                                onChange={() => toggleCategory(subCatId)}
                                className="w-4 h-4 rounded border-brown/30 text-[#F26B3A] focus:ring-[#F26B3A] cursor-pointer"
                              />
                              <span className="text-sm text-gray-600 group-hover:text-[#F26B3A] transition-colors">{subCat.name || subCat}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside> */}

        {/* Product Grid Area */}
        <div className="w-full lg:w-full flex flex-col">
          {/* Sorting */}
          <div className="flex justify-end items-center gap-4 mb-6">
            <span className="text-brown font-medium text-sm">Sort By :</span>
            <select 
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setPage(1); // Optional: Reset page on sort change
              }}
              className="border border-brown/20 bg-transparent rounded-lg px-4 py-2 text-brown font-medium text-sm focus:outline-none focus:border-brown w-48 cursor-pointer shadow-sm"
            >
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest Arrivals</option>
            </select>
          </div>

          {/* Grid */}
          {loading && page === 1 ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {products.map(product => (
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

              {/* Pagination */}
              {page < totalPages && (
                <div className="flex justify-center mb-16">
                  <button 
                    onClick={() => setPage(p => p + 1)}
                    disabled={loading}
                    className="border border-brown text-brown px-8 py-3 rounded-full font-bold text-sm tracking-wide hover:bg-brown hover:text-white transition-colors flex items-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={18} /> : "SHOW MORE PRODUCTS"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-brown/50 text-xl font-medium mb-2">No products found</div>
              <p className="text-brown/40">Try adjusting your category filters.</p>
            </div>
          )}
        </div>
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
  );
}

export default function ProductListPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      <Suspense fallback={<div className="flex-1 flex justify-center items-center"><Loader2 className="animate-spin text-[#F26B3A]" size={48} /></div>}>
        <ProductListContent />
      </Suspense>
      <Footer />
    </div>
  );
}
