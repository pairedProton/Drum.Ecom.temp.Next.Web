"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { closeAuthModal } from "../store/authSlice";
import { X } from "lucide-react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

export default function AuthModal() {
  const { isAuthModalOpen } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isLoginView, setIsLoginView] = useState(true);

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity p-4">
      <div className="bg-background relative w-full max-w-md rounded-2xl shadow-2xl p-6 md:p-8 transform transition-all border border-brown/20 flex flex-col items-center">
        
        <button 
          onClick={() => dispatch(closeAuthModal())}
          className="absolute top-4 right-4 text-gray-400 hover:text-brown transition-colors bg-gray-100 hover:bg-gray-200 rounded-full p-1"
        >
          <X size={20} />
        </button>

        {isLoginView ? (
          <LoginForm onSwitch={() => setIsLoginView(false)} />
        ) : (
          <RegisterForm onSwitch={() => setIsLoginView(true)} />
        )}

      </div>
    </div>
  );
}
