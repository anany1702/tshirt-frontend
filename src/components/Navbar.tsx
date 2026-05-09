"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tighter">
              TSHIRT<span className="text-gray-400">.</span>CO
            </Link>
            
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
              <Link href="/shop" className="hover:text-black transition-colors">Shop All</Link>
              <Link href="/themes/marvel" className="hover:text-black transition-colors">Marvel</Link>
              <Link href="/themes/dc" className="hover:text-black transition-colors">DC</Link>
              <Link href="/themes/tech" className="hover:text-black transition-colors">Tech</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-black transition-colors">
              <Search size={20} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-gray-400 hover:text-black transition-colors relative"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-gray-400 hover:text-black transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
      <CartDrawer />
    </nav>
  );
}
