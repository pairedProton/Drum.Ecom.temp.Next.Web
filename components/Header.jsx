"use client";
import Image from "next/image";
import { Search, Truck, User, ShoppingCart, LogOut, Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { openAuthModal, logout } from "../store/authSlice";
import { useState } from "react";

export default function Header() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { categories, status: publicStatus } = useSelector((state) => state.public);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const { totals: cartTotals } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleProtectedAction = (e, path) => {
    if (!isAuthenticated) {
      e.preventDefault();
      dispatch(openAuthModal());
    } else if (path) {
      router.push(path);
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: "SHOP", href: "/product-list" },
    { label: "PACK & COMBOS", href: "/combos" },
    { label: "DEAL OF THE DAY", href: "/deals" },
    { label: "BLOGS", href: "/blogs" },
  ];

  return (
    <header className="w-full relative z-50">
      {/* Top Banner */}
      <div className="bg-brown text-white py-2 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-wider px-4 text-center">
        <Truck size={18} className="shrink-0" />
        <span>FREE SHIPPING ON ORDERS ABOVE ₹499</span>
      </div>

      {/* Main Navbar */}
      <div className="bg-blue px-4 sm:px-10 py-4 flex items-center justify-between relative">
        
        {/* Hamburger Menu (Mobile/Tablet) */}
        <button 
          className="xl:hidden text-white p-2 hover:text-yellow transition-colors"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        <Link href="/" className="flex-shrink-0 relative w-32 sm:w-40 h-10 sm:h-14 block mx-auto xl:mx-0">
          <Image
            src="/navbar/logo.png"
            alt="Taurus Naturals Logo"
            fill
            className="object-contain object-center xl:object-left"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-8 text-white font-bold tracking-widest text-sm h-full">
          {navLinks.map((link) => (
             <Link key={link.label} href={link.href} className="relative group hover:text-yellow transition-colors py-4 block">
               {link.label}
               <svg width="40" height="8" viewBox="0 0 40 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-yellow opacity-0 group-hover:opacity-100 transition-opacity">
                 <path d="M1 4C1 4 4.5 7 9.5 7C14.5 7 18 1 22.5 1C27 1 31 7 35 7C39 7 39 4 39 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
               </svg>
             </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-8 text-white">
          {/* <button className="hover:text-yellow transition-colors hidden sm:block">
            <Search size={22} />
          </button>
          <button 
            onClick={(e) => handleProtectedAction(e, "/track")}
            className="hover:text-yellow transition-colors hidden sm:block"
          >
            <Truck size={22} />
          </button> */}
          
          {isAuthenticated ? (
            <div className="relative group/user hidden sm:block">
              <Link href="/user" className="hover:text-yellow transition-colors flex items-center gap-2">
                <User size={22} />
              </Link>
              <div className="absolute right-0 top-full mt-4 w-48 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover/user:opacity-100 group-hover/user:visible transition-all duration-300 rounded-lg p-2 text-gray-800 z-[100]">
                <div className="px-4 py-2 border-b border-gray-100 font-semibold truncate">
                  Hi, {user?.first_name || user?.phone || "User"}
                </div>
                <Link href="/user" className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-orange transition-colors">
                  My Profile
                </Link>
                <button 
                  onClick={() => dispatch(logout())}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 hover:text-orange transition-colors text-red-500 flex items-center gap-2"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => dispatch(openAuthModal())}
              className="hover:text-yellow transition-colors hidden sm:block"
            >
              <User size={22} />
            </button>
          )}

          <button 
            onClick={(e) => handleProtectedAction(e, "/wishlist")}
            className="hover:text-yellow transition-colors block relative"
          >
            <Heart size={22} />
            {isAuthenticated && wishlistItems && wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow text-brown text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </button>

          <button 
            onClick={(e) => handleProtectedAction(e, "/cart")}
            className="hover:text-yellow transition-colors block relative"
          >
            <ShoppingCart size={22} />
            {isAuthenticated && cartTotals?.itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow text-brown text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartTotals.itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] xl:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="absolute top-0 left-0 bottom-0 w-[280px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6 bg-blue text-white flex items-center justify-between">
              <span className="font-grandstander font-bold text-xl">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="hover:text-yellow transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col py-4 px-6 gap-6 font-bold text-brown">
              {navLinks.map((link) => (
                <Link key={link.label} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange transition-colors">
                  {link.label}
                </Link>
              ))}
              
              <hr className="border-brown/10" />
              
              <Link href="/track" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 hover:text-orange transition-colors">
                <Truck size={20} /> Track Order
              </Link>
              
              {isAuthenticated ? (
                <>
                  <Link href="/user" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 hover:text-orange transition-colors">
                    <User size={20} /> My Profile
                  </Link>
                  <button onClick={() => { dispatch(logout()); setIsMobileMenuOpen(false); }} className="flex items-center gap-3 text-red-500 hover:text-red-600 transition-colors">
                    <LogOut size={20} /> Logout
                  </button>
                </>
              ) : (
                <button onClick={() => { setIsMobileMenuOpen(false); dispatch(openAuthModal()); }} className="flex items-center gap-3 hover:text-orange transition-colors">
                  <User size={20} /> Login / Register
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
