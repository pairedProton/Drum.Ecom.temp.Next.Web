"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, CreditCard, Smartphone, Building2, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function CheckoutModal({ isOpen, onClose, amount }) {
  const router = useRouter();
  const [step, setStep] = useState("select_method"); // select_method, enter_details, processing, success
  const [selectedMethod, setSelectedMethod] = useState(null);

  if (!isOpen) return null;

  const handlePay = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(() => {
        router.push("/payment-confirmed");
      }, 1000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[999] flex justify-center items-center font-sans">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-md mx-4 rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header - Razorpay Style */}
        <div className="bg-[#121212] text-white p-6 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center overflow-hidden">
                <Image src="/navbar/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Taurus Naturals</h3>
                <p className="text-white/60 text-xs">Payment Demo</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          <div className="mt-2">
            <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Amount to pay</p>
            <p className="text-3xl font-light">₹ {amount.toFixed(2)}</p>
          </div>
        </div>

        {/* Body */}
        <div className="bg-white flex-1 p-6 min-h-[300px] flex flex-col">
          
          {step === "select_method" && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <p className="text-sm font-bold text-gray-800 mb-4 uppercase tracking-wider">Select Payment Method</p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => { setSelectedMethod("upi"); setStep("enter_details"); }}
                  className="w-full flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#F26B3A] hover:bg-orange-50/30 transition-all text-left group"
                >
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">UPI / QR</p>
                    <p className="text-xs text-gray-500">Google Pay, PhonePe, Paytm & more</p>
                  </div>
                </button>
                
                <button 
                  onClick={() => { setSelectedMethod("card"); setStep("enter_details"); }}
                  className="w-full flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#F26B3A] hover:bg-orange-50/30 transition-all text-left group"
                >
                  <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Card</p>
                    <p className="text-xs text-gray-500">Visa, MasterCard, RuPay & more</p>
                  </div>
                </button>

                <button 
                  onClick={() => { setSelectedMethod("netbanking"); setStep("enter_details"); }}
                  className="w-full flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#F26B3A] hover:bg-orange-50/30 transition-all text-left group"
                >
                  <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Netbanking</p>
                    <p className="text-xs text-gray-500">All Indian banks supported</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === "enter_details" && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setStep("select_method")} className="text-gray-400 hover:text-gray-800">
                  <ArrowLeft size={18} />
                </button>
                <p className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                  {selectedMethod === "upi" ? "Enter UPI ID" : selectedMethod === "card" ? "Enter Card Details" : "Select Bank"}
                </p>
              </div>
              
              <div className="flex-1">
                {selectedMethod === "card" ? (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">Card Number</label>
                      <input type="text" placeholder="4000 1234 5678 9010" className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500" />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="text-xs text-gray-500 mb-1 block">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-gray-500 mb-1 block">CVV</label>
                        <input type="password" placeholder="123" className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="text-xs text-gray-500 mb-1 block">Demo Input</label>
                    <input type="text" placeholder="Enter any dummy details" className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-blue-500" />
                  </div>
                )}
              </div>

              <button 
                onClick={handlePay}
                className="w-full bg-[#3399cc] text-white font-bold rounded-lg py-4 mt-6 hover:bg-[#2b88b6] transition-colors flex items-center justify-center gap-2"
              >
                Pay ₹ {amount.toFixed(2)}
              </button>
            </div>
          )}

          {step === "processing" && (
            <div className="animate-in fade-in duration-300 flex flex-col items-center justify-center h-full flex-1 py-12">
              <Loader2 size={48} className="text-[#3399cc] animate-spin mb-4" />
              <h3 className="font-bold text-gray-800 text-lg mb-2">Processing Payment...</h3>
              <p className="text-gray-500 text-sm text-center">Please do not close this window or press back button.</p>
            </div>
          )}

          {step === "success" && (
            <div className="animate-in fade-in zoom-in duration-300 flex flex-col items-center justify-center h-full flex-1 py-12">
              <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-2">Payment Successful</h3>
              <p className="text-gray-500 text-sm text-center">Redirecting to confirmation page...</p>
            </div>
          )}

        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-medium">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 0C2.23858 0 0 2.23858 0 5V6C0 8.76142 2.23858 11 5 11C7.76142 11 10 8.76142 10 6V5C10 2.23858 7.76142 0 5 0ZM8 6C8 7.65685 6.65685 9 5 9C3.34315 9 2 7.65685 2 6V5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5V6ZM5 3C3.89543 3 3 3.89543 3 5V6C3 7.10457 3.89543 8 5 8C6.10457 8 7 7.10457 7 6V5C7 3.89543 6.10457 3 5 3Z" fill="currentColor"/></svg>
          Secured by Razorpay Demo
        </div>

      </div>
    </div>
  );
}
