import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 'coke-original',
    name: 'Coca-Cola Original',
    description: 'The classic taste you know and love. Best served ice cold.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'original',
    sugarFree: false,
    tags: ['Classic', 'Bestseller'],
  },
  {
    id: 'coke-zero',
    name: 'Coca-Cola Zero Sugar',
    description: 'Real Coca-Cola taste, zero sugar.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'zero',
    sugarFree: true,
    tags: ['Zero Sugar', 'Popular'],
  },
  {
    id: 'diet-coke',
    name: 'Diet Coke',
    description: 'Crisp, cold, and refreshing. The perfect light cola.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'diet',
    sugarFree: true,
    tags: ['Light', 'Refreshing'],
  },
  {
    id: 'coke-cherry',
    name: 'Coca-Cola Cherry',
    description: 'The classic taste of Coca-Cola with a sweet cherry twist.',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'flavors',
    sugarFree: false,
    tags: ['Flavor', 'Sweet'],
  },
  {
    id: 'coke-vanilla',
    name: 'Coca-Cola Vanilla',
    description: 'Smooth vanilla flavor blended with classic Coca-Cola.',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'flavors',
    sugarFree: false,
    tags: ['Flavor', 'Smooth'],
  },
  {
    id: 'coke-zero-cherry',
    name: 'Coca-Cola Zero Sugar Cherry',
    description: 'Cherry flavor, real Coca-Cola taste, zero sugar.',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'zero',
    sugarFree: true,
    tags: ['Zero Sugar', 'Flavor'],
  },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'all';
  const { addToCart } = useCart();

  const filteredProducts = products.filter(product => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'sugar-free') return product.sugarFree;
    return product.category === categoryFilter;
  });

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'original', label: 'Original' },
    { id: 'zero', label: 'Zero Sugar' },
    { id: 'diet', label: 'Diet' },
    { id: 'flavors', label: 'Flavors' },
    { id: 'sugar-free', label: 'Sugar Free' },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-zinc-50">
      <div className="bg-zinc-950 text-white py-16 mb-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold tracking-tighter mb-4"
          >
            Our Products
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            Explore our wide range of refreshing beverages. From the classic original to exciting new flavors.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 sticky top-28">
              <div className="flex items-center gap-2 font-bold text-lg mb-6 uppercase tracking-wider">
                <Filter className="w-5 h-5" /> Filters
              </div>
              <div className="flex flex-col gap-3">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSearchParams({ category: category.id })}
                    className={`text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                      categoryFilter === category.id
                        ? 'bg-[#FF0000] text-white'
                        : 'hover:bg-zinc-100 text-zinc-600'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 group flex flex-col"
                >
                  <Link to={`/products/${product.id}`} className="relative aspect-square bg-zinc-50 flex items-center justify-center p-8 overflow-hidden">
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                      {product.tags.map(tag => (
                        <span key={tag} className="bg-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full object-contain transform group-hover:scale-110 transition-transform duration-500 drop-shadow-xl"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <Link to={`/products/${product.id}`}>
                      <h3 className="text-xl font-bold mb-2 hover:text-[#FF0000] transition-colors">{product.name}</h3>
                    </Link>
                    <p className="text-zinc-500 text-sm mb-6 flex-1">{product.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="w-12 h-12 bg-zinc-900 text-white rounded-full flex items-center justify-center hover:bg-[#FF0000] transition-colors shadow-md hover:shadow-lg hover:-translate-y-1 transform duration-200"
                        aria-label="Add to cart"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-24 bg-white rounded-2xl border border-zinc-100">
                <h3 className="text-2xl font-bold mb-2">No products found</h3>
                <p className="text-zinc-500">Try changing your filters to see more results.</p>
                <button 
                  onClick={() => setSearchParams({ category: 'all' })}
                  className="mt-6 px-6 py-3 bg-[#FF0000] text-white rounded-full font-bold uppercase tracking-wide hover:bg-red-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
