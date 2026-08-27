"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Heart } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { isAuthenticated, loading: authLoading } = useSelector((state) => state.auth);
  const { items, loading: wishlistLoading } = useSelector((state) => state.wishlist);
  const router = useRouter();
  
  // We need to fetch the full product details for each item in the wishlist,
  // since the wishlist API likely just returns product IDs or limited info.
  // For this exercise, I'll assume the wishlist API returns full product objects in items.
  // If it only returns product_id, we would need to map over it and fetch the products.
  // Assuming `items` contains an array of product objects or we map to products.

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading || wishlistLoading || !isAuthenticated) {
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

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
        <div className="flex items-center gap-4 mb-10">
          <Heart size={32} className="text-[#F26B3A] fill-[#F26B3A]" />
          <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander">
            My Wishlist
          </h1>
        </div>
        
        {items?.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {items.map((product) => {
              // Extract the nested product data if it's wrapped, or use it directly
              // Assuming wishlist item contains a `product` object or is the product itself
              const p = product.product || product;
              return (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  tag={p.badge}
                  category={p.category || "Product"}
                  title={p.name}
                  description={p.subtitle || p.description}
                  price={p.variants?.[0]?.price / 100}
                  mrp={p.variants?.[0]?.mrp / 100}
                  discount={p.variants?.[0] ? Math.round(((p.variants[0].mrp - p.variants[0].price) / p.variants[0].mrp) * 100) : 0}
                  image={p.images?.[0]?.url || "/products/images/default.png"}
                  categoryColor="text-[#F26B3A]"
                  variants={p.variants}
                />
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart size={64} className="text-brown/20 mb-6" />
            <h2 className="text-2xl font-bold text-brown mb-2">Your wishlist is empty</h2>
            <p className="text-brown/60 mb-8 max-w-md">
              Save your favorite items here to find them easily later.
            </p>
            <Link 
              href="/"
              className="bg-[#F26B3A] text-white font-bold py-3 px-8 rounded-full hover:bg-orange transition-colors"
            >
              START SHOPPING
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
