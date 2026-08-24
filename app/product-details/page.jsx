import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ReviewsSection from "../../components/ReviewsSection";
import ProductGallery from "../../components/ProductGallery";
import ProductInfoTabs from "../../components/ProductInfoTabs";
import { ChevronRight, Heart, Leaf, Ban, HeartHandshake, Truck } from "lucide-react";
import Link from "next/link";

export default function ProductDetailsPage() {
  const images = [
    "/products/images/almonds.png",
    "/products/images/cashews.png",
    "/products/images/pista.png",
    "/products/images/raisins.png",
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 w-full pt-6 relative z-10">
        
        {/* Breadcrumbs */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 mb-8 text-sm text-brown/60 flex items-center gap-2">
          <Link href="/" className="hover:text-brown transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href="/product-list" className="hover:text-brown transition-colors">Dry fruits</Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-brown">Shelled Pistachios</span>
        </div>

        {/* Product Top Section */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-20">
          
          {/* Left: Gallery */}
          <div className="w-full">
            <ProductGallery images={images} />
          </div>

          {/* Right: Details */}
          <div className="w-full flex flex-col pt-4">
            <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander mb-4">Shelled Pistachios</h1>
            <p className="text-brown/80 mb-4 leading-relaxed text-sm md:text-base">
              A naturally sweet and buttery raw nut that is versatile and delicious. Pistachios are a completely plant-based protein, rich in antioxidants, and something to snack and feel good about.
            </p>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6 text-sm text-brown">
              <div className="flex text-yellow">
                {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <span className="font-bold">4.8</span>
              <span className="text-brown/60">(30 reviews)</span>
              <a href="#reviews" className="text-[#F26B3A] hover:underline text-xs ml-2 font-bold uppercase tracking-wider">View reviews</a>
            </div>

            <p className="text-brown font-bold mb-4">Net: 750g</p>
            
            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl font-bold text-brown">₹ 349.00</span>
              <span className="text-lg text-brown/50 line-through">₹ 449.00</span>
              <span className="text-sm font-bold text-[#F26B3A]">(20% OFF)</span>
              <span className="text-xs text-brown/60">(Incl. of all taxes)</span>
            </div>

            {/* Select Size */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-brown mb-2 uppercase tracking-wide">Select Size</label>
              <div className="relative">
                <select className="w-full appearance-none border border-brown/20 bg-white rounded-xl px-4 py-4 text-brown font-medium focus:outline-none focus:border-brown cursor-pointer">
                  <option>750g</option>
                  <option>1kg</option>
                  <option>500g</option>
                </select>
                <ChevronRight size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-brown/50 rotate-90 pointer-events-none" />
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-brown/20 bg-white rounded-xl h-14 w-32 shrink-0">
                <button className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors">-</button>
                <span className="flex-1 text-center font-bold text-brown">1</span>
                <button className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors">+</button>
              </div>
              <button className="flex-1 h-14 bg-brown text-white rounded-xl font-bold tracking-widest text-sm hover:bg-brown/90 transition-colors shadow-lg shadow-brown/20">
                ADD TO CART
              </button>
              <button className="h-14 w-14 border border-brown/20 rounded-xl flex items-center justify-center text-brown hover:border-brown hover:text-[#F26B3A] transition-colors shrink-0 bg-white">
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Info Pills */}
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-2 bg-[#F3EFE4] px-4 py-2 rounded-full text-xs font-semibold text-brown shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                Easy Returns & Exchange within 15 days
              </div>
              <div className="flex items-center gap-2 bg-[#F3EFE4] px-4 py-2 rounded-full text-xs font-semibold text-brown shrink-0">
                <Truck size={14} />
                Delivery in your Area in 2-3 days
              </div>
            </div>

            {/* Offers & Rewards */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-bold text-brown uppercase tracking-widest">Offers & Rewards</h4>
                <a href="#" className="text-[10px] text-brown underline">2 available offers</a>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
                <div className="border border-brown/10 bg-white p-4 rounded-xl min-w-[240px] shrink-0 snap-start shadow-sm">
                  <p className="font-bold text-brown text-sm mb-1">BUY 2 GET 1 PRODUCT FREE</p>
                  <p className="text-brown/60 text-xs mb-3">Coupon code below</p>
                  <div className="bg-background rounded px-3 py-1.5 border border-dashed border-brown/30 text-center font-bold text-brown text-xs uppercase tracking-widest">
                    BUY2GET1
                  </div>
                </div>
                <div className="border border-brown/10 bg-white p-4 rounded-xl min-w-[240px] shrink-0 snap-start shadow-sm">
                  <p className="font-bold text-brown text-sm mb-1">FREE SHIPPING OVER ₹999</p>
                  <p className="text-brown/60 text-xs mb-3">Less price to pay here</p>
                  <div className="bg-background rounded px-3 py-1.5 border border-dashed border-brown/30 text-center font-bold text-brown text-xs uppercase tracking-widest">
                    AUTOFREESHIP
                  </div>
                </div>
              </div>
            </div>

            {/* Key Benefits */}
            <div>
              <h4 className="text-xs font-bold text-brown uppercase tracking-widest mb-4">Key Benefits</h4>
              <div className="flex flex-wrap gap-3">
                <span className="border border-[#F26B3A] text-[#F26B3A] bg-transparent rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide shadow-sm">Supports Immunity Naturally</span>
                <span className="border border-[#F26B3A] text-[#F26B3A] bg-transparent rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide shadow-sm">Rich in Antioxidants</span>
                <span className="border border-[#F26B3A] text-[#F26B3A] bg-transparent rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide shadow-sm">Delicious Salty-Sweet</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section (Inline) */}
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 py-16 mb-4 border-t border-brown/10">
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

        {/* Product Info Tabs */}
        <ProductInfoTabs />
        
        {/* Reviews Section */}
        <div id="reviews" className="bg-background pt-12 pb-12 -mt-4">
          <ReviewsSection />
        </div>
        
      </main>

      <Footer />
    </div>
  );
}
