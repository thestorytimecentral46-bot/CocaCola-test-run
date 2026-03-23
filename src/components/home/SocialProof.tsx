import React from 'react';
import { motion } from 'motion/react';
import { Star, Globe, Users, Heart } from 'lucide-react';

export default function SocialProof() {
  const stats = [
    { icon: Globe, value: "200+", label: "Countries Served" },
    { icon: Users, value: "1.9B", label: "Servings Daily" },
    { icon: Heart, value: "135+", label: "Years of Joy" },
    { icon: Star, value: "4.9/5", label: "Customer Rating" },
  ];

  return (
    <section className="bg-zinc-50 py-16 border-b border-zinc-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 bg-red-100 text-[#FF0000] rounded-full flex items-center justify-center mb-2">
                <stat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-zinc-900">{stat.value}</h3>
              <p className="text-sm uppercase tracking-wider text-zinc-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
