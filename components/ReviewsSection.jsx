import ReviewsAnimation from "./ReviewsAnimation";
import ReviewsSwiper from "./ReviewsSwiper";

export default function ReviewsSection({ productId }) {
  return (
    <section className="bg-background w-full pt-32 pb-16 relative z-10">
      <ReviewsAnimation />
      <div className="max-w-[1400px] mx-auto w-full flex flex-col relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full px-4 md:px-8 mb-8 gap-4">
          <h2 id="reviews-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2C2C2C]">
            What our community says
          </h2>
          <a href="#" id="reviews-link" className="font-medium text-[#2C2C2C]/70 hover:text-[#2C2C2C] transition-colors mb-2">
            View All
          </a>
        </div>

        <ReviewsSwiper productId={productId} />
        
      </div>
    </section>
  );
}
