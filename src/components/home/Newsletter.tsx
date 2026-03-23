import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section className="py-24 bg-zinc-50 border-t border-zinc-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-zinc-100 relative overflow-hidden"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#FF0000] via-red-500 to-[#FF0000]" />
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-50 rounded-full blur-3xl opacity-50" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-red-50 rounded-full blur-3xl opacity-50" />

            <div className="relative z-10">
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-zinc-900">
                Join the Coca-Cola Family
              </h2>
              <p className="text-zinc-500 text-lg mb-8 max-w-lg mx-auto">
                Sign up for our newsletter and get <span className="font-bold text-[#FF0000]">10% off</span> your first order, plus exclusive access to new flavors and promotions.
              </p>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 text-green-800 p-6 rounded-2xl font-medium flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-xl font-bold">You're on the list!</p>
                  <p className="text-sm opacity-80">Check your inbox for your 10% off code.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full px-6 py-4 rounded-full border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] focus:ring-4 focus:ring-red-100 transition-all text-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="bg-[#FF0000] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200"
                  >
                    {status === 'loading' ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>Subscribe <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </form>
              )}
              <p className="text-xs text-zinc-400 mt-6 font-medium">
                By subscribing, you agree to our Terms of Service and Privacy Policy. You can unsubscribe at any time.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
