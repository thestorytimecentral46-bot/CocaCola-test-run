import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsVisible(false)}
      />
      <div className="relative bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-zinc-900" />
        </button>
        
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-2/5 bg-[#FF0000] p-8 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
            <img 
              src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop" 
              alt="Coca-Cola Can" 
              className="relative z-10 w-full max-w-[120px] object-contain drop-shadow-2xl transform -rotate-12"
            />
          </div>
          
          <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">You're In!</h3>
                <p className="text-zinc-500">Check your email for your 10% off code.</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold tracking-tight mb-2 uppercase text-[#FF0000]">Wait!</h2>
                <h3 className="text-xl font-bold mb-4">Get 10% Off Your First Order</h3>
                <p className="text-zinc-500 text-sm mb-6">
                  Join the Coca-Cola family and get exclusive access to new flavors, limited editions, and special offers.
                </p>
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#FF0000] focus:border-transparent transition-all"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#FF0000] text-white font-bold uppercase tracking-wide py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Claim My 10% Off
                  </button>
                </form>
                <p className="text-xs text-zinc-400 mt-4 text-center">
                  By signing up, you agree to our Terms and Privacy Policy.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
