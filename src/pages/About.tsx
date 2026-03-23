import React from 'react';
import { motion } from 'motion/react';
import { History, Globe, Heart, Leaf } from 'lucide-react';

export default function About() {
  const values = [
    { icon: History, title: "Our Heritage", desc: "Since 1886, we've been refreshing the world and making a difference." },
    { icon: Globe, title: "Global Reach", desc: "Enjoyed in over 200 countries, bringing people together across cultures." },
    { icon: Heart, title: "Community", desc: "Supporting local communities and fostering connections everywhere we go." },
    { icon: Leaf, title: "Sustainability", desc: "Committed to a World Without Waste and sustainable practices." },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=2000&auto=format&fit=crop"
            alt="Vintage Coca-Cola"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold tracking-tighter mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-medium max-w-3xl mx-auto text-zinc-200"
          >
            More than just a drink. A symbol of happiness, togetherness, and refreshment for over a century.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6">
        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {values.map((value, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-50 p-8 rounded-3xl text-center border border-zinc-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-red-100 text-[#FF0000] rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline/History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tighter mb-6">
              The Birth of a Legend
            </h2>
            <p className="text-zinc-600 text-lg mb-6 leading-relaxed">
              In May 1886, Dr. John S. Pemberton, a pharmacist in Atlanta, Georgia, created the syrup for Coca-Cola. He carried a jug of the new product down the street to Jacobs' Pharmacy, where it was sampled, pronounced "excellent" and placed on sale for five cents a glass as a soda fountain drink.
            </p>
            <p className="text-zinc-600 text-lg leading-relaxed">
              Carbonated water was teamed with the new syrup to produce a drink that was at once "Delicious and Refreshing," a theme that continues to echo today wherever Coca-Cola is enjoyed.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop" 
              alt="Vintage Coca-Cola bottle" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
