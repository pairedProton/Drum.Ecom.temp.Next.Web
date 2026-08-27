"use client";
import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ArrowRight, ArrowLeft, Loader2, ShoppingCart } from "lucide-react";
import CheckoutModal from "../../components/CheckoutModal";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { fetchCart, addToCartAPI } from "../../store/cartSlice";

export default function CartPage() {
  const [showCheckout, setShowCheckout] = useState(false);
  const { isAuthenticated, loading: authLoading } = useSelector((state) => state.auth);
  const { items, totals, loading: cartLoading } = useSelector((state) => state.cart);
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading || cartLoading || !isAuthenticated) {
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

  // Update quantity handler
  const handleUpdateQuantity = (item, newQuantity) => {
    if (newQuantity < 0) return;
    dispatch(addToCartAPI({
      product_id: item.product_id,
      variant_id: item.variant_id,
      quantity: newQuantity
    }));
  };

  // Convert paise to rupees
  const formatPrice = (paise) => (paise / 100).toFixed(2);

  // Totals from API (in paise)
  const subtotal = totals?.subtotal || 0;
  const grandTotal = subtotal; // add shipping logic if needed

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander">Your Cart</h1>
          <Link href="/" className="hidden sm:flex items-center gap-2 text-brown font-bold text-sm uppercase tracking-wider hover:text-[#F26B3A] transition-colors">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>
        
        {items && items.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Cart Items */}
            <div className="w-full lg:w-2/3">
              <div className="bg-white rounded-[2rem] border border-brown/10 shadow-sm overflow-hidden">
                <div className="hidden sm:grid grid-cols-12 gap-4 p-6 border-b border-brown/10 text-xs font-bold text-brown/50 uppercase tracking-wider">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                  <div className="col-span-1"></div>
                </div>
                
                <div className="flex flex-col divide-y divide-brown/5">
                  {items.map((item, index) => {
                    const price = item.price || 0;
                    const mrp = item.mrp || 0;
                    const size = item.size || "";
                    const image = item.image?.url || "/products/images/default.png";

                    return (
                      <div key={item.id || index} className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-6 items-center">
                        {/* Product Info */}
                        <div className="col-span-1 sm:col-span-6 flex gap-4 items-center">
                          <div className="w-20 h-20 bg-[#FDF8E6] rounded-xl flex items-center justify-center p-2 shrink-0 border border-brown/5">
                            <Image src={image} alt={item.name || "Product"} width={60} height={60} className="object-contain" />
                          </div>
                          <div>
                            <h3 className="font-bold text-brown text-lg leading-tight mb-1">{item.name || "Unknown Product"}</h3>
                            <p className="text-sm text-brown/60 mb-2">Size: {size}</p>
                            <div className="flex items-center gap-2 sm:hidden">
                              <span className="font-bold text-brown">₹ {formatPrice(price)}</span>
                              {mrp > price && <span className="text-xs text-brown/40 line-through">₹ {formatPrice(mrp)}</span>}
                            </div>
                          </div>
                        </div>

                        {/* Quantity */}
                        <div className="col-span-1 sm:col-span-3 flex sm:justify-center mt-4 sm:mt-0">
                          <div className="flex items-center border border-brown/20 bg-gray-50 rounded-lg h-10 w-28">
                            <button 
                              onClick={() => handleUpdateQuantity(item, item.quantity - 1)}
                              className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors"
                            >-</button>
                            <span className="flex-1 text-center font-bold text-brown text-sm">{item.quantity || 1}</span>
                            <button 
                              onClick={() => handleUpdateQuantity(item, item.quantity + 1)}
                              className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors"
                            >+</button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="hidden sm:block col-span-2 text-right">
                          <p className="font-bold text-brown text-lg">₹ {formatPrice(price * (item.quantity || 1))}</p>
                          {mrp > price && <p className="text-xs text-brown/40 line-through">₹ {formatPrice(mrp * (item.quantity || 1))}</p>}
                        </div>

                        {/* Remove */}
                        <div className="absolute top-6 right-6 sm:relative sm:top-0 sm:right-0 col-span-1 flex justify-end">
                          <button 
                            onClick={() => handleUpdateQuantity(item, 0)}
                            className="text-brown/30 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-[#FDF8E6] rounded-[2rem] p-8 border border-brown/10 shadow-sm sticky top-24">
                <h3 className="text-2xl font-bold text-brown font-grandstander mb-6">Order Summary</h3>
                
                <div className="flex flex-col gap-4 mb-6 pb-6 border-b border-brown/10">
                  <div className="flex justify-between items-center text-brown/80">
                    <span>Subtotal</span>
                    <span className="font-bold text-brown">₹ {formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between items-center text-brown/80">
                    <span>Shipping</span>
                    <span className="font-bold text-[#378543]">Free</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-8">
                  <span className="text-lg font-bold text-brown uppercase tracking-wider">Total</span>
                  <span className="text-3xl font-bold text-brown">₹ {formatPrice(grandTotal)}</span>
                </div>

                <button 
                  disabled
                  className="w-full bg-brown/50 cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors mb-4"
                  title="Payment Gateway is not set up yet"
                >
                  CHECKOUT NOW <ArrowRight size={18} />
                </button>
                
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-brown/50 uppercase tracking-wider">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  Secure SSL Checkout
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-[2rem] border border-brown/10 shadow-sm">
            <div className="w-24 h-24 bg-[#FDF8E6] rounded-full flex items-center justify-center text-brown/20 mb-6">
              <ShoppingCart size={40} />
            </div>
            <h2 className="text-3xl font-bold text-brown font-grandstander mb-4">Your cart is empty</h2>
            <p className="text-brown/60 mb-8 max-w-md mx-auto">
              Looks like you haven't added any natural goodness to your cart yet. Discover our premium selections.
            </p>
            <Link 
              href="/"
              className="bg-[#F26B3A] text-white font-bold text-sm tracking-wider uppercase py-4 px-8 rounded-full hover:bg-[#F26B3A]/90 transition-colors shadow-lg shadow-[#F26B3A]/20"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </main>

      <Footer />

      <CheckoutModal isOpen={showCheckout} onClose={() => setShowCheckout(false)} totalAmount={grandTotal} />
    </div>
  );
}
