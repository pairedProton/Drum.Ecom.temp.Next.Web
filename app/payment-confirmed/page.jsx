import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

export default function PaymentConfirmedPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[800px] mx-auto w-full px-4 py-20 relative z-10 flex flex-col items-center justify-center text-center">
        
        <div className="w-24 h-24 bg-[#378543]/10 text-[#378543] rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-500">
          <CheckCircle2 size={48} />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          Payment Successful!
        </h1>
        
        <p className="text-brown/80 text-lg mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          Thank you for choosing Taurus Naturals. Your order has been placed and is being processed.
        </p>

        <div className="bg-white rounded-3xl p-8 w-full border border-brown/10 shadow-sm mb-10 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
          <div className="flex items-center gap-3 justify-center text-brown font-bold text-xl pb-4 border-b border-brown/10">
            <Package size={24} className="text-[#F26B3A]" />
            Order #TN-123456
          </div>
          
          <div className="flex justify-between items-center text-sm mt-2">
            <span className="text-brown/60">Amount Paid</span>
            <span className="font-bold text-brown">₹ 947.00</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-brown/60">Payment Method</span>
            <span className="font-bold text-brown">UPI</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-brown/60">Estimated Delivery</span>
            <span className="font-bold text-[#378543]">August 24, 2026</span>
          </div>
        </div>

        <Link 
          href="/product-list" 
          className="inline-flex items-center justify-center gap-3 h-14 px-8 bg-brown text-white rounded-xl font-bold tracking-widest text-sm hover:bg-[#F26B3A] transition-colors shadow-lg shadow-brown/20 group animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500"
        >
          CONTINUE SHOPPING
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
        
      </main>

      <Footer />
    </div>
  );
}
