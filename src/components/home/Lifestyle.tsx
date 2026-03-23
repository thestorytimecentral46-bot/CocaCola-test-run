import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function Lifestyle() {
  return (
    <section className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop"
                alt="Friends enjoying Coca-Cola"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
              <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[#FF0000] hover:scale-110 transition-all duration-300 group">
                <Play className="w-8 h-8 text-white ml-1 group-hover:text-white" fill="currentColor" />
              </button>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#FF0000] rounded-full blur-3xl opacity-30"
            />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-white rounded-full blur-3xl opacity-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-serif text-5xl md:text-6xl font-bold tracking-tighter mb-6 leading-tight">
              Share a Coke,<br />Share a Smile.
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
              Every bottle of Coca-Cola is an invitation to connect. Whether it's a summer barbecue, a movie night, or just a moment to yourself, make it special with the refreshing taste you love.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-4xl font-bold text-[#FF0000] mb-2">100%</h4>
                <p className="text-sm uppercase tracking-wider text-zinc-500 font-bold">Recyclable Bottles</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-[#FF0000] mb-2">Zero</h4>
                <p className="text-sm uppercase tracking-wider text-zinc-500 font-bold">Sugar Options</p>
              </div>
            </div>

            <button className="self-start px-8 py-4 bg-white text-zinc-900 rounded-full font-bold uppercase tracking-wide hover:bg-[#FF0000] hover:text-white transition-colors">
              Discover Our Story
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
