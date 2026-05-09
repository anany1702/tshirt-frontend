"use client";

import { useCart } from "@/context/CartContext";
import { X, ShoppingBag, Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, removeItem, updateQuantity, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h2 className="text-xl font-serif">Your Bag</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-50 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
                    <ShoppingBag size={32} strokeWidth={1} />
                  </div>
                  <p className="text-gray-500 mb-6">Your bag is empty</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-black text-white px-8 py-3 font-bold uppercase text-[10px] tracking-widest"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-24 bg-gray-50 border border-gray-100 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <h3 className="text-sm font-bold">{item.name}</h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                        {item.size} / {item.color}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border border-gray-100 h-8">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-full flex items-center justify-center hover:bg-gray-50"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-8 h-full flex items-center justify-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-full flex items-center justify-center hover:bg-gray-50"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <span className="text-sm font-bold">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 uppercase text-[10px] tracking-widest font-bold">Subtotal</span>
                  <span className="text-xl font-sans font-bold">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-[10px] text-gray-400 italic">Shipping and taxes calculated at checkout</p>
                <Link href="/checkout">
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full bg-black text-white py-4 font-bold uppercase text-xs tracking-widest hover:bg-gray-900 transition-all"
                  >
                    Proceed to Checkout
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
