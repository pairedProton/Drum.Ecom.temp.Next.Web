"use client";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ReviewsSection from "../../../components/ReviewsSection";
import ProductGallery from "../../../components/ProductGallery";
import ProductInfoTabs from "../../../components/ProductInfoTabs";
import { ChevronRight, Heart, Leaf, Ban, HeartHandshake, Truck, Loader2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { openAuthModal } from "../../../store/authSlice";
import { addToCartAPI } from "../../../store/cartSlice";
import { toggleWishlistAPI } from "../../../store/wishlistSlice";
import { toast } from "react-toastify";

export default function ProductDetailsPage() {
  const { id } = useParams();
  
  const [product, setProduct] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  const isWishlisted = wishlistItems?.some((item) => item.id === id || item.product_id === id);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      dispatch(openAuthModal());
      return;
    }
    
    if (product && product.variants && product.variants[selectedVariantIndex]) {
      setAddingToCart(true);
      dispatch(addToCartAPI({
        product_id: product.id,
        variant_id: product.variants[selectedVariantIndex].id,
        quantity
      })).then((res) => {
        if (!res.error) {
          toast.success("Added to Cart");
        } else {
          toast.error("Failed to add to Cart");
        }
      }).finally(() => setAddingToCart(false));
    }
  };

  const handleWishlistClick = () => {
    if (!isAuthenticated) {
      dispatch(openAuthModal());
      return;
    }
    dispatch(toggleWishlistAPI(id)).then((res) => {
      if (!res.error) {
        toast.success(isWishlisted ? "Removed from Wishlist" : "Added to Wishlist");
      }
    });
  };

  useEffect(() => {
    if (!id) return;
    
    setLoading(true);

    Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`).then(res => res.json()).catch(() => null),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/faqs/${id}`).then(res => res.json()).catch(() => null)
    ])
    .then(([productRes, faqsRes]) => {
      if (productRes?.success && productRes?.data) {
        setProduct(productRes.data);
      }
      if (faqsRes?.success && faqsRes?.data?.faqs) {
        setFaqs(faqsRes.data.faqs);
      }
    })
    .catch(err => console.error("Error fetching product details", err))
    .finally(() => setLoading(false));

  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-background font-poppins">
        <Header />
        <main className="flex-1 w-full flex items-center justify-center">
          <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-background font-poppins">
        <Header />
        <main className="flex-1 w-full flex flex-col items-center justify-center pt-20 pb-40 px-4 text-center">
          <h1 className="text-4xl font-bold text-brown font-grandstander mb-4">Product Not Found</h1>
          <p className="text-brown/60 mb-8">We couldn't find the product you're looking for.</p>
          <Link href="/product-list" className="bg-brown text-white font-bold py-3 px-8 rounded-full hover:bg-brown/90 transition-colors">
            Back to Shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const activeVariant = product.variants?.[selectedVariantIndex] || product.variants?.[0];
  
  // Extract images
  let images = [];
  if (activeVariant?.images?.length > 0) {
    images = activeVariant.images.map(img => img.url);
  } else if (product.images?.length > 0) {
    images = product.images.map(img => img.url || img);
  } else {
    // Fallback if no images
    images = ["/products/images/almonds.png"]; 
  }

  // Calculate pricing
  const price = activeVariant ? activeVariant.price / 100 : 0;
  const mrp = activeVariant ? activeVariant.mrp / 100 : 0;
  const discountPercent = mrp > 0 && price > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 w-full pt-6 relative z-10">
        
        {/* Breadcrumbs */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 mb-8 text-sm text-brown/60 flex items-center gap-2">
          <Link href="/" className="hover:text-brown transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href="/product-list" className="hover:text-brown transition-colors">Shop</Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-brown">{product.name}</span>
        </div>

        {/* Product Top Section */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-20">
          
          {/* Left: Gallery */}
          <div className="w-full">
            <ProductGallery images={images} />
          </div>

          {/* Right: Details */}
          <div className="w-full flex flex-col pt-4">
            <div className="flex items-center gap-3 mb-2">
              {product.badge && (
                <span className="bg-[#F26B3A] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander mb-2">{product.name}</h1>
            {product.subtitle && <p className="text-[#F26B3A] font-medium mb-4">{product.subtitle}</p>}
            
            <p className="text-brown/80 mb-4 leading-relaxed text-sm md:text-base">
              {product.description}
            </p>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6 text-sm text-brown">
              <div className="flex text-yellow">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.floor(product.rating || 0) ? "text-yellow" : "text-brown/20"}>★</span>
                ))}
              </div>
              <span className="font-bold">{product.rating || 0}</span>
              <span className="text-brown/60">({product.review_count || 0} reviews)</span>
              <a href="#reviews" className="text-[#F26B3A] hover:underline text-xs ml-2 font-bold uppercase tracking-wider">View reviews</a>
            </div>

            {activeVariant && (
              <p className="text-brown font-bold mb-4">Net: {activeVariant.size}</p>
            )}
            
            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl font-bold text-brown">₹ {price.toFixed(2)}</span>
              {mrp > price && (
                <>
                  <span className="text-lg text-brown/50 line-through">₹ {mrp.toFixed(2)}</span>
                  {discountPercent > 0 && <span className="text-sm font-bold text-[#F26B3A]">({discountPercent}% OFF)</span>}
                </>
              )}
              <span className="text-xs text-brown/60">(Incl. of all taxes)</span>
            </div>

            {/* Select Size */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-bold text-brown mb-2 uppercase tracking-wide">Select Size</label>
                <div className="relative">
                  <select 
                    value={selectedVariantIndex}
                    onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
                    className="w-full appearance-none border border-brown/20 bg-white rounded-xl px-4 py-4 text-brown font-medium focus:outline-none focus:border-brown cursor-pointer"
                  >
                    {product.variants.map((v, i) => (
                      <option key={v.id || i} value={i}>{v.size}</option>
                    ))}
                  </select>
                  <ChevronRight size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-brown/50 rotate-90 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-brown/20 bg-white rounded-xl h-14 w-32 shrink-0">
                <button onClick={decreaseQuantity} className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors">-</button>
                <span className="flex-1 text-center font-bold text-brown">{quantity}</span>
                <button onClick={increaseQuantity} className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors">+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 h-14 bg-brown text-white rounded-xl font-bold tracking-widest text-sm hover:bg-brown/90 transition-colors shadow-lg shadow-brown/20 flex items-center justify-center gap-2"
              >
                {addingToCart ? <Loader2 className="animate-spin" size={20} /> : "ADD TO CART"}
              </button>
              <button 
                onClick={handleWishlistClick}
                className="h-14 w-14 border border-brown/20 rounded-xl flex items-center justify-center text-brown hover:border-brown hover:text-[#F26B3A] transition-colors shrink-0 bg-white"
              >
                <Heart size={20} strokeWidth={1.5} fill={isWishlisted ? "#F26B3A" : "none"} className={isWishlisted ? "text-[#F26B3A]" : ""} />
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
            {product.offers && product.offers.length > 0 && (
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-brown uppercase tracking-widest">Offers & Rewards</h4>
                  <span className="text-[10px] text-brown underline">{product.offers.length} available offers</span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
                  {product.offers.map((offer) => (
                    <div key={offer.id} className="border border-brown/10 bg-white p-4 rounded-xl min-w-[240px] shrink-0 snap-start shadow-sm">
                      <p className="font-bold text-brown text-sm mb-1">{offer.name}</p>
                      <p className="text-brown/60 text-xs mb-3">Coupon code below</p>
                      <div className="bg-background rounded px-3 py-1.5 border border-dashed border-brown/30 text-center font-bold text-brown text-xs uppercase tracking-widest">
                        {offer.code}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Benefits */}
            {product.key_benefits && product.key_benefits.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-brown uppercase tracking-widest mb-4">Key Benefits</h4>
                <div className="flex flex-wrap gap-3">
                  {product.key_benefits.map((benefit, i) => (
                    <span key={i} className="border border-[#F26B3A] text-[#F26B3A] bg-transparent rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide shadow-sm">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}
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
        <ProductInfoTabs 
          howToUse={product.how_to_use} 
          keyIngredients={product.key_ingredients}
          faqs={faqs}
        />
        
        {/* Reviews Section */}
        <div id="reviews" className="bg-background pt-12 pb-12 -mt-4">
          <ReviewsSection productId={product.id} />
        </div>
        
      </main>

      <Footer />
    </div>
  );
}
