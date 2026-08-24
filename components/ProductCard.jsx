import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ tag, category, title, description, price, mrp, discount, isBestSeller, image, categoryColor }) {
  return (
    <div className="bg-[#FDF8E6] rounded-2xl p-4 flex flex-col relative w-full shadow-sm hover:shadow-md transition-shadow">
      {/* Best Seller Tag */}
      {isBestSeller && (
        <div className="absolute top-4 left-4 bg-red text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
          BEST SELLER
        </div>
      )}

      {/* Product Image */}
      <Link href="/product-details" className="w-full aspect-[4/5] bg-gray-100 rounded-xl mb-4 relative flex items-center justify-center overflow-hidden p-4 group">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <div className="w-3/5 h-3/5 bg-brown/10 rounded-lg flex items-center justify-center text-brown/40 font-bold text-center group-hover:scale-110 transition-transform duration-300">
            Product<br/>Image
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex justify-between items-start mb-1">
        <span className={`text-[10px] font-bold uppercase tracking-wider ${categoryColor || 'text-brown/60'}`}>{category}</span>
        <button className="text-brown hover:text-red transition-colors">
          <Heart size={20} strokeWidth={1.5} />
        </button>
      </div>

      <h3 className="font-bold text-lg text-brown leading-tight mb-1">{title}</h3>
      <p className="text-xs text-brown/70 mb-3">{description}</p>

      {/* Price */}
      <div className="flex items-center gap-2 mb-4">
        <span className="font-bold text-brown">₹ {price.toFixed(2)}</span>
        <span className="text-xs text-brown/50 line-through">₹ {mrp.toFixed(2)}</span>
        <span className="text-xs font-bold text-brown">({discount}% OFF)</span>
      </div>

      {/* Weight Selector */}
      <div className="mb-4">
        <div className="w-full border border-brown/20 rounded-md px-3 py-2 text-sm text-brown bg-white flex justify-between items-center cursor-pointer">
          <span>1 KG</span>
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#64422D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button className="w-full bg-brown text-white py-3 rounded-full font-bold text-sm hover:bg-brown/90 transition-colors">
        ADD TO CART
      </button>
    </div>
  );
}
