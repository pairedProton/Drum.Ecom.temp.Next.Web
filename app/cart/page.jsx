"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import CheckoutModal from "../../components/CheckoutModal";

export default function CartPage() {
  const [showCheckout, setShowCheckout] = useState(false);
  const cartItems = [
    {
      id: 1,
      title: "Shelled Pistachios",
      variant: "750g",
      price: 349.00,
      mrp: 449.00,
      quantity: 1,
      image: "/products/images/cashews.png"
    },
    {
      id: 2,
      title: "Hibiscus Tea",
      variant: "500g",
      price: 299.00,
      mrp: 399.00,
      quantity: 2,
      image: "/products/images/almonds.png"
    }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalMRP = cartItems.reduce((acc, item) => acc + (item.mrp * item.quantity), 0);
  const discount = totalMRP - subtotal;
  const shipping = 0; // Free shipping over 499

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/product-list" className="w-10 h-10 rounded-full border border-brown flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-colors shrink-0">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander">Your Cart</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          
          {/* Left Column - Cart Items */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-brown/10 flex flex-col gap-6 relative">
              {cartItems.map((item, index) => (
                <div key={item.id} className={`flex flex-col sm:flex-row items-start sm:items-center gap-6 ${index !== cartItems.length - 1 ? 'border-b border-brown/5 pb-6' : ''}`}>
                  {/* Image */}
                  <Link href="/product-details" className="w-24 h-24 sm:w-32 sm:h-32 bg-[#FDF8E6] rounded-2xl flex items-center justify-center p-3 shrink-0 relative overflow-hidden group border border-brown/5 hover:border-brown/20 transition-colors">
                    <Image src={item.image} alt={item.title} fill className="object-contain drop-shadow-md p-2 group-hover:scale-110 transition-transform duration-300" />
                  </Link>
                  
                  {/* Details */}
                  <div className="flex-1 flex flex-col gap-1 w-full">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <Link href="/product-details" className="hover:text-[#F26B3A] transition-colors">
                          <h3 className="font-bold text-xl text-brown">{item.title}</h3>
                        </Link>
                        <p className="text-sm text-brown/60 mb-2 font-medium">Size: {item.variant}</p>
                      </div>
                      <button className="text-brown/40 hover:text-red transition-colors p-2 bg-red/5 rounded-full hover:bg-red/10">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-end mt-2 gap-4">
                      {/* Price */}
                      <div className="flex flex-col">
                        <span className="font-bold text-xl text-brown">₹ {(item.price * item.quantity).toFixed(2)}</span>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-brown/50 line-through">₹ {(item.mrp * item.quantity).toFixed(2)}</span>
                          <span className="font-bold text-[#F26B3A]">Save ₹ {((item.mrp - item.price) * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                      
                      {/* Qty */}
                      <div className="flex items-center border border-brown/20 bg-white rounded-xl h-11 w-32 shadow-sm">
                        <button className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors">-</button>
                        <span className="flex-1 text-center font-bold text-brown text-sm">{item.quantity}</span>
                        <button className="flex-1 flex items-center justify-center text-brown hover:text-[#F26B3A] transition-colors">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Continue Shopping */}
            <Link href="/product-list" className="inline-flex items-center gap-2 text-brown font-bold text-sm tracking-wide hover:text-[#F26B3A] transition-colors self-start mt-2">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          {/* Right Column - Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-[#FDF8E6] rounded-[2rem] p-8 lg:p-10 sticky top-24 border border-brown/10 shadow-sm relative overflow-hidden">
              
              {/* Decorative wave on top of summary */}
              <div className="absolute top-0 left-0 w-full h-2 bg-[#F26B3A]"></div>
              
              <h2 className="text-2xl font-bold text-brown font-grandstander mb-8">Order Summary</h2>
              
              <div className="flex flex-col gap-5 text-brown text-sm mb-6 border-b border-brown/10 pb-6">
                <div className="flex justify-between items-center">
                  <span className="text-brown/80 font-medium">Subtotal</span>
                  <span className="font-bold text-base">₹ {totalMRP.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-[#378543]">
                  <span className="font-bold">Discount</span>
                  <span className="font-bold text-base">- ₹ {discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-brown/80 font-medium">Shipping</span>
                  <span className="font-bold text-base">{shipping === 0 ? "Free" : `₹ ${shipping.toFixed(2)}`}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-10">
                <span className="text-lg font-bold text-brown">Total</span>
                <span className="text-3xl font-bold text-brown">₹ {subtotal.toFixed(2)}</span>
              </div>

              <button 
                onClick={() => setShowCheckout(true)}
                className="w-full h-16 bg-brown text-white rounded-2xl font-bold tracking-widest text-sm hover:bg-[#F26B3A] transition-colors shadow-lg shadow-brown/20 flex items-center justify-center gap-3 mb-4 group"
              >
                PROCEED TO CHECKOUT
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
              
              <div className="flex items-center justify-center gap-2 text-xs text-brown/60">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                Guaranteed safe & secure checkout.
              </div>
            </div>
          </div>

        </div>
      </main>

      <CheckoutModal 
        isOpen={showCheckout} 
        onClose={() => setShowCheckout(false)} 
        amount={subtotal} 
      />

      <Footer />
    </div>
  );
}
