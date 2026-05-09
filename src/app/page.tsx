"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen pt-16">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10"
          >
            <span className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold tracking-widest uppercase mb-4">
              Premium DTF Printing
            </span>
            <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
              Wear Your <br />
              <span className="text-gray-400 italic font-medium">Imagination</span>
            </h1>
            <p className="text-gray-500 text-lg mb-8 max-w-md leading-relaxed">
              Experience the highest quality Direct-to-Film prints on premium heavyweight cotton. 
              Built for comfort, designed for expression.
            </p>
            
            <div className="flex items-center gap-4">
              <button className="bg-black text-white px-8 py-4 rounded-none font-bold hover:bg-gray-800 transition-all flex items-center gap-2 group">
                Shop Collection
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-b-2 border-black px-4 py-4 font-bold hover:text-gray-500 hover:border-gray-500 transition-all">
                View Lookbook
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative h-[600px] bg-white flex items-center justify-center p-12 border border-gray-100 shadow-2xl"
          >
             {/* Mockup Placeholder */}
             <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-gray-300 font-serif italic text-3xl">
                <span>T-Shirt</span>
                <span className="text-sm not-italic font-sans uppercase tracking-widest mt-2">Premium Mockup</span>
             </div>
          </motion.div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white -z-0" />
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl">Browse by Theme</h2>
              <p className="text-gray-400 mt-2">Curated designs for every obsession.</p>
            </div>
            <Link href="/shop" className="text-sm font-bold border-b border-black">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Marvel', 'DC', 'Tech'].map((theme, i) => (
              <Link href="/product/1" key={theme}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="aspect-[4/5] bg-gray-50 border border-gray-100 flex flex-col justify-end p-8 relative overflow-hidden group cursor-pointer"
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                  <h3 className="text-3xl font-serif z-10">{theme}</h3>
                  <span className="text-xs uppercase tracking-widest text-gray-400 mt-2 z-10 font-bold group-hover:text-black transition-colors">Explore Collection</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
