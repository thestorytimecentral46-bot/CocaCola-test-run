import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Search, Navigation, Phone, Clock } from 'lucide-react';

const stores = [
  { id: 1, name: "Coca-Cola Store Atlanta", address: "121 Baker St NW, Atlanta, GA 30313", phone: "(404) 676-5151", hours: "10:00 AM - 5:00 PM", distance: "0.5 mi" },
  { id: 2, name: "World of Coca-Cola", address: "121 Baker St NW, Atlanta, GA 30313", phone: "(404) 676-5151", hours: "10:00 AM - 5:00 PM", distance: "0.5 mi" },
  { id: 3, name: "Coca-Cola Store Orlando", address: "1520 E Buena Vista Dr, Orlando, FL 32830", phone: "(407) 560-8090", hours: "10:00 AM - 10:00 PM", distance: "400 mi" },
  { id: 4, name: "Coca-Cola Store Las Vegas", address: "3785 S Las Vegas Blvd, Las Vegas, NV 89109", phone: "(702) 270-5952", hours: "10:00 AM - 10:00 PM", distance: "1800 mi" },
];

export default function StoreLocator() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="pt-24 pb-16 min-h-screen bg-zinc-50 flex flex-col">
      <div className="container mx-auto px-4 md:px-6 flex-1 flex flex-col">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold tracking-tighter mb-4"
          >
            Find a Store
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg max-w-2xl mx-auto"
          >
            Locate the nearest Coca-Cola store or authorized retailer to experience the magic in person.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 flex-1">
          {/* Sidebar */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder="Enter zip code or city"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-zinc-200 focus:outline-none focus:border-[#FF0000] focus:ring-4 focus:ring-red-100 transition-all text-lg"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-400" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-zinc-100 hover:bg-zinc-200 rounded-full transition-colors">
                  <Navigation className="w-5 h-5 text-zinc-600" />
                </button>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {stores.map((store) => (
                  <div key={store.id} className="p-6 border border-zinc-100 rounded-2xl hover:border-[#FF0000] hover:shadow-md transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg group-hover:text-[#FF0000] transition-colors">{store.name}</h3>
                      <span className="text-xs font-bold bg-zinc-100 text-zinc-600 px-2 py-1 rounded-full">{store.distance}</span>
                    </div>
                    <div className="flex items-start gap-3 text-zinc-500 text-sm mb-2">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                      <p>{store.address}</p>
                    </div>
                    <div className="flex items-center gap-3 text-zinc-500 text-sm mb-2">
                      <Phone className="w-4 h-4 shrink-0" />
                      <p>{store.phone}</p>
                    </div>
                    <div className="flex items-center gap-3 text-zinc-500 text-sm">
                      <Clock className="w-4 h-4 shrink-0" />
                      <p>{store.hours}</p>
                    </div>
                    <button className="mt-4 w-full py-2 border border-zinc-200 rounded-full text-sm font-bold uppercase tracking-wide hover:bg-zinc-50 transition-colors">
                      Get Directions
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="w-full lg:w-2/3 bg-zinc-200 rounded-3xl overflow-hidden min-h-[400px] relative border border-zinc-200 shadow-inner">
            {/* Placeholder for actual map integration (Google Maps, Mapbox, etc.) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 p-8 text-center">
              <MapPin className="w-16 h-16 mb-4 opacity-50" />
              <h3 className="text-2xl font-bold mb-2 text-zinc-500">Interactive Map</h3>
              <p className="max-w-md">In a production environment, this area would integrate with Google Maps or Mapbox API to display store locations interactively.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
