import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PromotionBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#FF0000] text-white py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-bold uppercase tracking-widest mb-4 backdrop-blur-sm"
            >
              Limited Time Offer
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-bold tracking-tighter mb-2"
            >
              Buy 2 Get 1 Free
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/80 text-lg max-w-md mx-auto md:mx-0"
            >
              Stock up on your favorites. Mix and match any 12-packs.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-4 bg-black/20 p-6 rounded-2xl backdrop-blur-md border border-white/10"
          >
            <div className="flex items-center gap-2 text-white/80 font-bold uppercase tracking-widest text-sm mb-2">
              <Clock className="w-4 h-4" /> Ends In
            </div>
            <div className="flex gap-4 text-center">
              <div className="flex flex-col">
                <span className="text-4xl font-bold font-mono bg-white text-[#FF0000] w-16 h-16 rounded-xl flex items-center justify-center shadow-lg">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="text-xs uppercase tracking-widest mt-2 font-bold opacity-80">Hours</span>
              </div>
              <div className="text-4xl font-bold self-start mt-2 opacity-50">:</div>
              <div className="flex flex-col">
                <span className="text-4xl font-bold font-mono bg-white text-[#FF0000] w-16 h-16 rounded-xl flex items-center justify-center shadow-lg">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="text-xs uppercase tracking-widest mt-2 font-bold opacity-80">Mins</span>
              </div>
              <div className="text-4xl font-bold self-start mt-2 opacity-50">:</div>
              <div className="flex flex-col">
                <span className="text-4xl font-bold font-mono bg-white text-[#FF0000] w-16 h-16 rounded-xl flex items-center justify-center shadow-lg">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="text-xs uppercase tracking-widest mt-2 font-bold opacity-80">Secs</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link 
              to="/products" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#FF0000] rounded-full font-bold uppercase tracking-wide hover:bg-zinc-100 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1 transform duration-200"
            >
              Shop The Sale
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
