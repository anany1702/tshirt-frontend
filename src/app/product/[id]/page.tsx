"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ShieldCheck, Truck, RotateCcw, Plus, Minus, Star } from "lucide-react";
import Link from "next/link";

import { useCart } from "@/context/CartContext";

// Mock data to simulate backend response
const MOCK_PRODUCT = {
  id: "1",
  name: "Essential Heavyweight Tee",
  description: "Crafted from 300GSM premium combed cotton, our Essential Heavyweight Tee offers a structured fit that holds its shape. Features high-definition DTF printing for long-lasting, vibrant colors.",
  base_price: 1299,
  category: "Essentials",
  variants: [
    { id: "v1", size: "S", color: "Black", price: 1299, sku: "ESS-BLK-S" },
    { id: "v2", size: "M", color: "Black", price: 1299, sku: "ESS-BLK-M" },
    { id: "v3", size: "L", color: "Black", price: 1299, sku: "ESS-BLK-L" },
    { id: "v4", size: "XL", color: "Black", price: 1399, sku: "ESS-BLK-XL" },
    { id: "v5", size: "XXL", color: "Black", price: 1499, sku: "ESS-BLK-XXL" },
    { id: "v6", size: "S", color: "White", price: 1299, sku: "ESS-WHT-S" },
    { id: "v7", size: "M", color: "White", price: 1299, sku: "ESS-WHT-M" },
  ]
};

const SIZES = ["S", "M", "L", "XL", "XXL"];
const COLORS = ["Black", "White"];

export default function ProductPage() {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Black");
  const [quantity, setQuantity] = useState(1);

  // Find price for selected variant
  const currentVariant = MOCK_PRODUCT.variants.find(
    v => v.size === selectedSize && v.color === selectedColor
  ) || MOCK_PRODUCT.variants[0];

  const handleAddToCart = () => {
    addItem({
      id: currentVariant.id,
      name: MOCK_PRODUCT.name,
      price: currentVariant.price,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    });
  };

  return (
    <main className="min-h-screen bg-white pb-24">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-400 mb-8">
          <Link href="/" className="hover:text-black">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-black">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-black">{MOCK_PRODUCT.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[4/5] bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden relative group"
            >
              {/* Product Image Placeholder */}
              <div className="flex flex-col items-center text-gray-300 font-serif italic text-4xl">
                <span>{selectedColor} Tee</span>
                <span className="text-xs not-italic font-sans uppercase tracking-[0.2em] mt-4 opacity-50">Front View</span>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-black text-white text-[10px] font-bold px-3 py-1 uppercase tracking-tighter">Premium DTF</span>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-gray-50 border border-gray-100 cursor-pointer hover:border-black transition-colors" />
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                 <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                 </div>
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">(48 Reviews)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">{MOCK_PRODUCT.name}</h1>
              <p className="text-2xl font-sans font-light text-gray-900 tracking-tighter">
                ₹{currentVariant.price.toLocaleString('en-IN')}
              </p>
            </div>

            <p className="text-gray-500 leading-relaxed mb-8 text-sm">
              {MOCK_PRODUCT.description}
            </p>

            <div className="space-y-8 mb-10">
              {/* Color Selector */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-4">Select Color: {selectedColor}</span>
                <div className="flex gap-3">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center
                        ${selectedColor === color ? 'border-black scale-110' : 'border-transparent hover:border-gray-200'}`}
                    >
                      <span 
                        className={`w-7 h-7 rounded-full border border-gray-100 ${color === 'Black' ? 'bg-black' : 'bg-white'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Select Size: {selectedSize}</span>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-black border-b border-black">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 px-6 border text-sm font-bold transition-all
                        ${selectedSize === size 
                          ? 'bg-black text-white border-black' 
                          : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300 hover:text-black'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Quantity</span>
                <div className="flex items-center border border-gray-100 h-12">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 h-full flex items-center justify-center font-bold border-x border-gray-100">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-12">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-5 font-bold hover:bg-gray-800 transition-all uppercase tracking-widest text-xs"
              >
                Add to Shopping Bag
              </button>
              <button className="w-full border border-gray-200 py-5 font-bold hover:bg-gray-50 transition-all uppercase tracking-widest text-xs">
                Add to Wishlist
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} strokeWidth={1.5} className="text-gray-400" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Fast Shipping India</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={20} strokeWidth={1.5} className="text-gray-400" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">7 Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={20} strokeWidth={1.5} className="text-gray-400" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Quality Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
