"use client";
import { useRef, useEffect, useState } from "react";
import { Plus, ArrowLeft, ArrowRight } from "lucide-react";

export default function RealStoriesSwiper() {
  const [videos, setVideos] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch("/commons/reel.json")
      .then(res => res.json())
      .then(data => {
        const items = data.items || [];
        // Flatten each item so product details are easy to access
        const mapped = items.map((item) => ({
          id: item.id,
          title: item.title,
          subtitle: item.subtitle,
          vid: item.vid,
          productName: item.product?.name || item.title,
          productSubtitle: item.product?.subtitle || item.subtitle,
          price: item.product?.price || 0,
          mrp: item.product?.mrp || 0,
          discount: item.product?.discount || 0,
          size: item.product?.size || "",
          productImage: item.product?.image || "",
        }));
        // Duplicate for more cards in the swiper
        const doubled = [...mapped, ...mapped].map((v, i) => ({ ...v, _key: `reel-${i}` }));
        setVideos(doubled);
      })
      .catch(err => console.error("Failed to load reel videos", err));
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full relative mt-8">
      
      {/* Scrollable Container */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-4 md:px-8 pb-8"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {videos.map((vid) => (
          <div key={vid._key} className="shrink-0 w-64 md:w-72 bg-[#FDF8E6] rounded-2xl overflow-hidden shadow-lg snap-center flex flex-col">
            {/* Video */}
            <div className="w-full h-80 relative bg-black/10">
              <video 
                src={vid.vid} 
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            
            {/* Product Details */}
            <div className="p-4 flex justify-between items-center bg-[#FDF8E6]">
              <div className="min-w-0 flex-1 mr-3">
                <h4 className="font-bold text-brown text-base truncate">{vid.productName}</h4>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="font-bold text-brown text-sm">₹ {Number(vid.price).toFixed(2)}</span>
                  {vid.mrp > vid.price && (
                    <span className="text-xs text-brown/50 line-through">₹{Number(vid.mrp).toFixed(2)}</span>
                  )}
                  {vid.discount > 0 && (
                    <span className="text-[10px] font-bold text-brown">({vid.discount}% OFF)</span>
                  )}
                </div>
              </div>
              
              <button 
                className="w-10 h-10 bg-brown rounded-xl flex items-center justify-center text-white hover:bg-brown/90 transition-colors shadow-sm shrink-0" 
                onClick={() => console.log('Added to cart:', vid.productName)}
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end gap-4 px-4 md:px-8 mt-2">
        <button 
          className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-black/50 hover:border-black/50 hover:text-black/80 transition-colors" 
          onClick={scrollLeft}
        >
          <ArrowLeft size={18} strokeWidth={1.5} />
        </button>
        <button 
          className="w-10 h-10 rounded-full border border-black/80 flex items-center justify-center text-black/80 hover:bg-black/10 transition-colors" 
          onClick={scrollRight}
        >
          <ArrowRight size={18} strokeWidth={1.5} />
        </button>
      </div>
      
    </div>
  );
}
