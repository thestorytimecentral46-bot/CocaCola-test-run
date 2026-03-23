import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const campaigns = [
  {
    id: 1,
    title: "Share a Coke",
    description: "Find your name, share a smile. The iconic campaign that brought personalization to every bottle.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop",
    year: "2014 - Present",
    tag: "Global"
  },
  {
    id: 2,
    title: "Taste the Feeling",
    description: "Celebrating the everyday moments made special with the simple pleasure of drinking a Coca-Cola.",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=1000&auto=format&fit=crop",
    year: "2016",
    tag: "Brand"
  },
  {
    id: 3,
    title: "Holidays are Coming",
    description: "The iconic Coca-Cola Christmas trucks bringing joy and festivity to towns around the world.",
    image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=1000&auto=format&fit=crop",
    year: "Seasonal",
    tag: "Holiday"
  }
];

export default function Campaigns() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-zinc-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold tracking-tighter mb-6"
          >
            Iconic Campaigns
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Explore the advertising and marketing campaigns that have shaped pop culture and brought people together.
          </motion.p>
        </div>

        <div className="space-y-24">
          {campaigns.map((campaign, index) => (
            <motion.div 
              key={campaign.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={campaign.image} 
                    alt={campaign.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[#FF0000] font-bold uppercase tracking-widest text-sm">{campaign.year}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                  <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm">{campaign.tag}</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                  {campaign.title}
                </h2>
                <p className="text-zinc-600 text-lg leading-relaxed mb-8">
                  {campaign.description}
                </p>
                <button className="self-start flex items-center gap-2 text-zinc-900 font-bold uppercase tracking-wide hover:text-[#FF0000] transition-colors group">
                  Explore Campaign <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
