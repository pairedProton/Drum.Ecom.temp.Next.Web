import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { ArrowLeft, SlidersHorizontal, Leaf, Ban, HeartHandshake } from "lucide-react";
import Link from "next/link";

const images = [
  "/products/images/almonds.png",
  "/products/images/cashews.png",
  "/products/images/dates.png",
  "/products/images/pista.png",
  "/products/images/raisins.png"
];

const demoProducts = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  tag: "PANTRY",
  category: "PANTRY",
  categoryColor: "text-[#378543]",
  title: "Hibiscus Tea",
  description: "Made in Vidarbha",
  price: 349.00,
  mrp: 449.00,
  discount: 22,
  isBestSeller: true,
  image: images[i % images.length]
}));

export default function ProductListPage({ searchParams }) {
  // Use category from URL or default to 'Dry Fruits'
  const categoryTitle = searchParams?.category || "Dry Fruits";

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
        {/* Title Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/" className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors shrink-0">
              <ArrowLeft size={20} strokeWidth={1.5} />
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander capitalize">{categoryTitle.toLowerCase()}</h1>
          </div>
          <p className="text-brown/80 md:text-lg mb-1 font-medium">
            Discover premium-quality dry fruits, carefully sourced for exceptional taste, freshness, and everyday nourishment.
          </p>
          <p className="text-brown/60 text-sm">Showing 45 products in Immunity</p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <button className="bg-[#F26B3A] text-white px-6 py-2.5 rounded-full font-bold text-sm tracking-wide flex items-center gap-2 hover:bg-[#F26B3A]/90 transition-colors shadow-sm">
            <SlidersHorizontal size={18} />
            Filters
          </button>
          
          <div className="flex items-center gap-3">
            <span className="text-brown font-medium text-sm">Sort By :</span>
            <select className="border border-brown/20 bg-transparent rounded-lg px-4 py-2 text-brown font-medium text-sm focus:outline-none focus:border-brown w-48 cursor-pointer shadow-sm">
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-3 mb-12">
          <button className="bg-[#F26B3A] text-white px-6 py-2 rounded-full font-bold text-sm border border-[#F26B3A] shadow-sm">
            All
          </button>
          <button className="bg-white/50 text-brown/80 px-6 py-2 rounded-full font-medium text-sm border border-brown/30 hover:border-brown hover:text-brown transition-colors">
            Cashew
          </button>
          <button className="bg-white/50 text-brown/80 px-6 py-2 rounded-full font-medium text-sm border border-brown/30 hover:border-brown hover:text-brown transition-colors">
            Raisins
          </button>
          <button className="bg-white/50 text-brown/80 px-6 py-2 rounded-full font-medium text-sm border border-brown/30 hover:border-brown hover:text-brown transition-colors">
            Pistachios
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {demoProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Pagination / Load More */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-24">
          <div className="w-full md:w-1/3">
            <p className="text-brown/70 text-sm font-medium mb-3 italic">Showing 12 of 45 Products</p>
            <div className="w-full h-1 bg-brown/10 rounded-full overflow-hidden">
              <div className="h-full bg-[#F26B3A] w-[26%] rounded-full"></div>
            </div>
          </div>
          <button className="border border-brown text-brown px-8 py-3 rounded-full font-bold text-sm tracking-wide hover:bg-brown hover:text-white transition-colors shrink-0 bg-transparent">
            SHOW MORE PRODUCTS
          </button>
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
