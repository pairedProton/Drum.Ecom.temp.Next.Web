"use client";
import { useRef, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

export default function ReviewsSwiper() {
  const [reviews, setReviews] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch("/commons/reviews.json")
      .then(res => res.json())
      .then(data => {
        setReviews(data);
      })
      .catch(err => console.error("Failed to load reviews", err));
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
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
        {reviews.map((review) => (
          <div key={review.id} className="shrink-0 w-[300px] md:w-[380px] bg-yellow rounded-[24px] p-8 shadow-sm snap-center flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="flex gap-1 mb-6 text-[#F26B3A]">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-brown/90 text-base leading-relaxed font-medium mb-8">
                {review.text}
              </p>
            </div>
            
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-white/50 shrink-0">
                <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-brown text-base">{review.name}</h4>
                <p className="text-xs text-brown/70 mt-0.5">{review.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end gap-4 px-4 md:px-8 mt-2">
        <button 
          className="w-12 h-12 rounded-full border border-brown/30 flex items-center justify-center text-brown/60 hover:border-brown hover:text-brown transition-colors" 
          onClick={scrollLeft}
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <button 
          className="w-12 h-12 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors" 
          onClick={scrollRight}
        >
          <ArrowRight size={20} strokeWidth={1.5} />
        </button>
      </div>
      
    </div>
  );
}
