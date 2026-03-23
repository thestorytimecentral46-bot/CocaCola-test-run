import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const featuredProducts = [
  {
    id: 'coke-original',
    name: 'Coca-Cola Original',
    description: 'The classic taste you know and love.',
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
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop', // Placeholder
    category: 'zero',
    sugarFree: true,
    tags: ['Zero Sugar', 'Popular'],
  },
  {
    id: 'diet-coke',
    name: 'Diet Coke',
    description: 'Crisp, cold, and refreshing.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop', // Placeholder
    category: 'diet',
    sugarFree: true,
    tags: ['Light', 'Refreshing'],
  },
];

export default function ProductHighlights() {
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold tracking-tighter mb-4"
          >
            Iconic Refreshment
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 max-w-2xl mx-auto text-lg"
          >
            Discover our most loved beverages. Ice-cold and ready to enjoy.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col items-center"
            >
              <Link to={`/products/${product.id}`} className="relative w-full aspect-[4/5] bg-zinc-50 rounded-2xl mb-6 overflow-hidden flex items-center justify-center p-8 group-hover:bg-zinc-100 transition-colors">
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.tags.map(tag => (
                    <span key={tag} className="bg-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full object-contain transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 drop-shadow-2xl"
                />
              </Link>
              
              <div className="text-center w-full px-4">
                <Link to={`/products/${product.id}`}>
                  <h3 className="text-2xl font-bold mb-2 hover:text-[#FF0000] transition-colors">{product.name}</h3>
                </Link>
                <p className="text-zinc-500 mb-4">{product.description}</p>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full font-bold uppercase tracking-wide text-sm hover:bg-[#FF0000] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-zinc-900 text-zinc-900 rounded-full font-bold uppercase tracking-wide hover:bg-zinc-900 hover:text-white transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
