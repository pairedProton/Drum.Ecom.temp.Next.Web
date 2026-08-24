import Image from "next/image";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    category: "DRY FRUITS",
    title: "Shelled Pistachios",
    description: "Rich in protein, fiber, and healthy minerals.",
    price: 349.00,
    mrp: 449.00,
    discount: 12,
    isBestSeller: true,
    image: "/products/images/almonds.png",
  },
  {
    id: 2,
    category: "DRY FRUITS",
    title: "Whole Cashew",
    description: "Helps in lower bad cholesterol.",
    price: 349.00,
    mrp: 449.00,
    discount: 12,
    isBestSeller: true,
    image: "/products/images/cashews.png",
  },
  {
    id: 3,
    category: "DRY FRUITS",
    title: "Yellow Raisins",
    description: "Helps in lower bad cholesterol.",
    price: 349.00,
    mrp: 449.00,
    discount: 12,
    isBestSeller: true,
    image: "/products/images/raisins.png",
  },
  {
    id: 4,
    category: "DRY FRUITS",
    title: "Cornflakes",
    description: "Helps in lower bad cholesterol.",
    price: 349.00,
    mrp: 449.00,
    discount: 12,
    isBestSeller: true,
    image: "/products/images/cashews.png",
  },
];

export default function ProductSection() {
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
          <p className="font-grandstander text-brown text-xl md:text-2xl">Explore our bestseller products</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Bottom controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6">
          {/* Progress bar / Dots indicator */}
          <div className="flex gap-2 w-full md:w-64 h-1.5 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full bg-brown w-1/4 rounded-full"></div>
          </div>
          
          <a href="#" className="font-grandstander text-brown text-lg font-bold border-b border-brown hover:text-red hover:border-red transition-colors">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
