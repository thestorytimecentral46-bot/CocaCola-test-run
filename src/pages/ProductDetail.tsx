import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Star, ShieldCheck, Truck, ArrowLeft, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Mock product data (in a real app, this would come from an API)
const products = [
  {
    id: 'coke-original',
    name: 'Coca-Cola Original',
    description: 'The classic taste you know and love. Best served ice cold.',
    longDescription: 'Coca-Cola Original Taste is the world\'s favorite soft drink and has been enjoyed since 1886. Whether you\'re sharing a meal with friends or relaxing at home, Coca-Cola is the perfect companion. Serve ice cold for maximum refreshment.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'original',
    sugarFree: false,
    tags: ['Classic', 'Bestseller'],
    nutrition: {
      calories: 140,
      sugar: '39g',
      caffeine: '34mg',
      sodium: '45mg'
    }
  },
  // ... other products would be here, assuming coke-original for now if not found
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  // Find product or default to original
  const product = products.find(p => p.id === id) || products[0];

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <Link to="/products" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-50 rounded-[3rem] p-12 flex items-center justify-center relative overflow-hidden aspect-square md:aspect-auto"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-200/50 to-transparent opacity-50" />
            <img 
              src={product.image} 
              alt={product.name} 
              className="relative z-10 w-full max-w-md object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 mb-4">
              {product.tags.map(tag => (
                <span key={tag} className="bg-zinc-100 text-zinc-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-zinc-500 text-sm font-medium">(1,284 reviews)</span>
            </div>
            
            <p className="text-3xl font-bold mb-6">${product.price.toFixed(2)}</p>
            
            <p className="text-zinc-600 text-lg mb-8 leading-relaxed">
              {product.longDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border-2 border-zinc-200 rounded-full h-14 w-full sm:w-32 justify-between px-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-[#FF0000] text-white h-14 rounded-full font-bold uppercase tracking-wide hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200"
              >
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-zinc-100 pt-8">
              <div className="flex items-center gap-3 text-zinc-600">
                <Truck className="w-5 h-5 text-[#FF0000]" />
                <span className="text-sm font-medium">Free shipping over $50</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-600">
                <ShieldCheck className="w-5 h-5 text-[#FF0000]" />
                <span className="text-sm font-medium">Secure checkout</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Nutrition Info */}
        <div className="bg-zinc-50 rounded-3xl p-8 md:p-12">
          <h2 className="font-serif text-3xl font-bold tracking-tighter mb-8 text-center">Nutrition Facts</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(product.nutrition).map(([key, value]) => (
              <div key={key} className="bg-white p-6 rounded-2xl text-center shadow-sm border border-zinc-100">
                <p className="text-zinc-500 text-sm uppercase tracking-wider font-bold mb-2">{key}</p>
                <p className="text-3xl font-bold text-[#FF0000]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
