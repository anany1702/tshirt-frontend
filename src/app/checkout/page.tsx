"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import { ShieldCheck, Truck, ArrowLeft, CreditCard } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", 
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "Delhi",
    pincode: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      customer_name: formData.name,
      customer_email: formData.email,
      customer_phone: formData.phone,
      shipping_line1: formData.line1,
      shipping_line2: formData.line2,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      items: items.map(item => ({
        variant_id: item.id,
        quantity: item.quantity,
        design_url: "https://example.com/designs/tshirt-01.png" // Simulated design URL
      }))
    };

    try {
      const response = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        clearCart();
        alert("Order placed successfully! Redirecting to home...");
        router.push("/");
      } else {
        alert("Failed to place order. Is the backend running?");
      }
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Error connecting to server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 pt-40 text-center">
          <h1 className="text-4xl font-serif mb-6">Your bag is empty</h1>
          <Link href="/">
            <button className="bg-black text-white px-8 py-4 font-bold uppercase text-xs tracking-widest hover:bg-gray-800 transition-all">
              Continue Shopping
            </button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-24">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left: Shipping Form */}
          <div className="lg:col-span-7">
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black mb-8 transition-colors">
              <ArrowLeft size={14} /> Back to Shop
            </Link>
            
            <h1 className="text-3xl font-serif mb-8">Shipping Information</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Phone Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors" placeholder="+91 00000 00000" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Street Address</label>
                <input required name="line1" value={formData.line1} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors mb-4" placeholder="House No / Building / Street" />
                <input name="line2" value={formData.line2} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors" placeholder="Apartment / Area / Landmark (Optional)" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">City</label>
                  <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">State</label>
                  <select name="state" value={formData.state} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors bg-white">
                    {INDIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Pincode</label>
                  <input required name="pincode" value={formData.pincode} onChange={handleInputChange} className="w-full border border-gray-100 h-12 px-4 focus:border-black outline-none transition-colors" placeholder="000 000" />
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h2 className="text-xl font-serif mb-6 flex items-center gap-2">
                  <CreditCard size={20} /> Payment
                </h2>
                <div className="p-6 bg-gray-50 border border-gray-100 text-sm text-gray-500">
                  <p>In this demonstration, payment is simulated. Clicking the button below will submit your order directly to the backend for fulfillment.</p>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-black text-white py-6 font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-all disabled:bg-gray-400"
              >
                {isSubmitting ? "Processing Order..." : "Complete Order"}
              </button>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-gray-50 p-8 border border-gray-100">
              <h2 className="text-xl font-serif mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex gap-4">
                      <div className="w-16 h-20 bg-white border border-gray-100 flex-shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold">{item.name}</h4>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                          {item.size} / {item.color}
                        </p>
                        <p className="text-[10px] font-bold mt-1">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 uppercase text-[10px] tracking-widest font-bold">Subtotal</span>
                  <span className="font-bold">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 uppercase text-[10px] tracking-widest font-bold">Shipping</span>
                  <span className="text-green-600 font-bold uppercase text-[10px]">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-gray-900 uppercase text-[10px] tracking-widest font-bold">Total Amount</span>
                  <span className="text-2xl font-sans font-bold tracking-tighter">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="mt-12 space-y-4">
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <Truck size={16} /> <span>Estimated Delivery: 3-5 Working Days</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <ShieldCheck size={16} /> <span>Secure SSL Encrypted Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
