import Image from "next/image";
import { Search, Truck, User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import categoriesData from "../public/commons/categories.json";

export default function Header() {
  return (
    <header className="w-full relative z-50">
      {/* Top Banner */}
      <div className="bg-brown text-white py-2 flex items-center justify-center gap-2 text-sm font-semibold tracking-wider">
        <Truck size={18} />
        <span>FREE SHIPPING ON ORDERS ABOVE ₹499</span>
      </div>

      {/* Main Navbar */}
      <div className="bg-blue px-10 py-4 flex items-center justify-between relative">
        <Link href="/" className="flex-shrink-0 relative w-40 h-14 block">
          <Image
            src="/navbar/logo.png"
            alt="Taurus Naturals Logo"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-white font-bold tracking-widest text-sm h-full">
          {/* SHOP Link with Mega Menu */}
          <div className="group h-full py-4">
            <Link href="#" className="relative group-hover:text-yellow transition-colors block">
              SHOP
              {/* Squiggly line */}
              <svg width="40" height="8" viewBox="0 0 40 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-yellow opacity-0 group-hover:opacity-100 transition-opacity">
                <path d="M1 4C1 4 4.5 7 9.5 7C14.5 7 18 1 22.5 1C27 1 31 7 35 7C39 7 39 4 39 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </Link>

            {/* Mega Menu Dropdown */}
            <div className="absolute left-0 top-full mt-0 w-full bg-background border-t border-brown/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top py-10 cursor-default z-[100] rounded-b-3xl">
              <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-8">
                {categoriesData.categories.map((category) => (
                  <div key={category.id} className="flex flex-col gap-4">
                    <Link href={`/product-list?category=${category.slug}`} className="flex items-center gap-2 group/cat">
                      <span className="font-bold text-brown text-sm tracking-wide group-hover/cat:text-[#F26B3A] transition-colors">
                        {category.name}
                      </span>
                    </Link>
                    <div className="flex flex-col gap-3">
                      {category.subcategories.map((sub, idx) => (
                        <Link 
                          key={idx} 
                          href={`/product-list?category=${category.slug}&subcategory=${encodeURIComponent(sub.name.toLowerCase().replace(/ /g, '-'))}`}
                          className="text-gray-600 text-sm hover:text-[#F26B3A] transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link href="#" className="hover:text-yellow transition-colors py-4">PACK & COMBOS</Link>
          <Link href="#" className="hover:text-yellow transition-colors py-4">DEAL OF THE DAY</Link>
          <Link href="#" className="hover:text-yellow transition-colors py-4">OUR STORY</Link>
        </nav>

        <div className="flex items-center gap-8 text-white">
          <button className="hover:text-yellow transition-colors">
            <Search size={22} />
          </button>
          <button className="hover:text-yellow transition-colors">
            <Truck size={22} />
          </button>
          <Link href="/user" className="hover:text-yellow transition-colors block">
            <User size={22} />
          </Link>
          <Link href="/cart" className="hover:text-yellow transition-colors block">
            <ShoppingCart size={22} />
          </Link>
        </div>
      </div>
    </header>
  );
}
