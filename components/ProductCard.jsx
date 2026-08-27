"use client";
import { Heart, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { openAuthModal } from "../store/authSlice";
import { toggleWishlistAPI } from "../store/wishlistSlice";
import { addToCartAPI } from "../store/cartSlice";
import { toast } from "react-toastify";

export default function ProductCard({ 
  id,
  tag, 
  category, 
  title, 
  description, 
  price: defaultPrice, 
  mrp: defaultMrp, 
  discount: defaultDiscount, 
  isBestSeller,
  badge, 
  image: defaultImage, 
  categoryColor,
  variants,
  size
}) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  const isWishlisted = wishlistItems?.some(item => item.id === id || item.product_id === id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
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

  const activeVariant = variants && variants.length > 0 ? variants[selectedVariantIndex] : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      dispatch(openAuthModal());
      return;
    }
    
    setAddingToCart(true);
    dispatch(addToCartAPI({
      product_id: id,
      variant_id: activeVariant ? activeVariant.id : id,
      quantity: 1
    })).then((res) => {
      if (!res.error) {
        toast.success("Added to Cart");
      } else {
        toast.error("Failed to add to Cart");
      }
    }).finally(() => setAddingToCart(false));
  };

  // Derive display values based on selected variant, falling back to default props
  // We assume variant price/mrp and default price/mrp from API are in paise (e.g. 27500 => 275.00)
  const displayPrice = activeVariant?.price ? activeVariant.price / 100 : (defaultPrice ? defaultPrice / 100 : 0);
  const displayMrp = activeVariant?.mrp ? activeVariant.mrp / 100 : (defaultMrp ? defaultMrp / 100 : 0);
  
  // Calculate discount if MRP is greater than Price
  const calculatedDiscount = displayMrp > displayPrice ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100) : defaultDiscount || 0;
  
  const displayImage = activeVariant?.images?.[0]?.url || defaultImage;

  // Determine badge text
  const displayBadge = badge === 'TOP_SELLER' ? 'BEST SELLER' : badge === 'MOST_LOVED' ? 'MOST LOVED' : isBestSeller ? 'BEST SELLER' : null;

  return (
    <div className="bg-[#FDF8E6] rounded-2xl p-4 flex flex-col relative w-full shadow-sm hover:shadow-md transition-shadow h-full">
      {/* Best Seller / Badge Tag */}
      {displayBadge && (
        <div className="absolute top-4 left-4 bg-[#F26B3A] text-white text-[10px] font-bold px-3 py-1.5 rounded-full z-10 shadow-sm">
          {displayBadge}
        </div>
      )}

      {/* Product Image */}
      <Link href={`/${category?.toLowerCase() === "combo" ? "combo-product-details" : "product-details"}/${id || ""}`} className="w-full aspect-[4/5]  rounded-xl mb-4 relative flex items-center justify-center overflow-hidden p-4 group">
        {displayImage ? (
          <img src={displayImage} alt={title} className="w-full h-full object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-300 mix-blend-multiply" />
        ) : (
          <div className="w-3/5 h-3/5 bg-brown/10 rounded-lg flex items-center justify-center text-brown/40 font-bold text-center group-hover:scale-110 transition-transform duration-300">
            Product<br/>Image
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex justify-between items-start mb-1 mt-auto">
        <span className={`text-[10px] font-bold uppercase tracking-wider ${categoryColor || 'text-brown/60'}`}>{category}</span>
        <button 
          onClick={handleWishlistClick}
          className={`transition-colors ${isWishlisted ? 'text-[#F26B3A]' : 'text-brown hover:text-[#F26B3A]'}`}
        >
          <Heart size={20} strokeWidth={1.5} fill={isWishlisted ? "#F26B3A" : "none"} />
        </button>
      </div>

      <h3 className="font-bold text-lg text-brown leading-tight mb-1 line-clamp-1" title={title}>{title}</h3>
      <p className="text-xs text-brown/70 mb-3 line-clamp-1" title={description}>{description}</p>

      {/* Price */}
      <div className="flex items-center gap-2 mb-4">
        <span className="font-bold text-brown text-lg">₹ {displayPrice ? displayPrice.toFixed(2) : "0.00"}</span>
        {displayMrp > displayPrice && (
          <span className="text-xs text-brown/50 line-through">₹ {displayMrp.toFixed(2)}</span>
        )}
        {calculatedDiscount > 0 && (
          <span className="text-xs font-bold text-[#378543]">({calculatedDiscount}% OFF)</span>
        )}
      </div>

      {/* Weight Selector */}
      <div className="mb-4 relative">
        {variants && variants.length > 0 ? (
          <>
            <select 
              value={selectedVariantIndex} 
              onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
              className="w-full border border-brown/20 rounded-md px-3 py-2.5 text-sm text-brown font-medium bg-white cursor-pointer focus:outline-none focus:border-brown/50 appearance-none shadow-sm"
            >
              {variants.map((v, idx) => (
                <option key={v.id || idx} value={idx}>{v.size}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="#64422D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </>
        ) : (
          <div className="w-full border border-brown/20 rounded-md px-3 py-2.5 text-sm text-brown font-medium bg-white flex justify-between items-center cursor-default shadow-sm">
            <span className="line-clamp-1 truncate" title={size || "1 KG"}>{size || "1 KG"}</span>
          </div>
        )}
      </div>

      {/* Add to Cart Button */}
      <button 
        onClick={handleAddToCart}
        disabled={addingToCart}
        className="w-full bg-brown text-white py-3 rounded-full font-bold text-sm tracking-wide hover:bg-brown/90 transition-colors shadow-md flex items-center justify-center gap-2"
      >
        {addingToCart ? <Loader2 className="animate-spin" size={20} /> : "ADD TO CART"}
      </button>
    </div>
  );
}
