import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function Checkout() {
  const { items, cartTotal, cartCount, setIsCartOpen } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-16 min-h-screen bg-zinc-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl max-w-lg w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-4xl font-bold mb-4">Order Confirmed!</h2>
          <p className="text-zinc-500 mb-8">
            Thank you for your purchase. Your order #CC-{Math.floor(Math.random() * 100000)} has been placed successfully.
          </p>
          <Link 
            to="/products"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#FF0000] text-white rounded-full font-bold uppercase tracking-wide hover:bg-red-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen bg-zinc-50">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <Link to="/products" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Shopping
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleCheckout}>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 mb-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  1. Shipping Information
                </h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">First Name</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Last Name</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Address</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2 md:col-span-1">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">City</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white" />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">State</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white" />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">ZIP</label>
                      <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  2. Payment Method
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Card Number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white font-mono" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white font-mono" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 uppercase tracking-wide">CVC</label>
                      <input type="text" placeholder="123" required className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] bg-zinc-50 focus:bg-white font-mono" />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isProcessing || cartCount === 0}
                    className="w-full mt-8 bg-[#FF0000] text-white py-4 rounded-xl font-bold uppercase tracking-wide hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg"
                  >
                    {isProcessing ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      `Pay $${(cartTotal + 5.99).toFixed(2)}`
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 sticky top-28">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto custom-scrollbar pr-2">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-zinc-50 rounded-lg p-2 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-zinc-500 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-100 pt-6 space-y-4">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Shipping</span>
                  <span>$5.99</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Tax</span>
                  <span>Calculated at next step</span>
                </div>
                <div className="border-t border-zinc-100 pt-4 flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span>${(cartTotal + 5.99).toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2 text-zinc-500 text-sm justify-center">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
