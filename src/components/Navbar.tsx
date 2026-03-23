import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Products', path: '/products' },
    { name: 'Our Story', path: '/about' },
    { name: 'Campaigns', path: '/campaigns' },
    { name: 'Find a Store', path: '/locator' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled || !isHome
            ? 'bg-white text-zinc-900 shadow-md py-4'
            : 'bg-transparent text-white py-6'
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <span className="font-serif text-2xl md:text-3xl font-bold tracking-tighter">
                Coca-Cola
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide uppercase">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="hover:text-[#FF0000] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            <Link to="/contact" className="hidden md:block">
              <User className="w-5 h-5 hover:text-[#FF0000] transition-colors" />
            </Link>
            <button
              className="relative"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5 hover:text-[#FF0000] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#FF0000] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <Link
              to="/products"
              className={cn(
                'hidden md:flex items-center justify-center px-6 py-2.5 rounded-full font-bold text-sm transition-transform hover:scale-105',
                isScrolled || !isHome
                  ? 'bg-[#FF0000] text-white'
                  : 'bg-white text-[#FF0000]'
              )}
            >
              Shop Now
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-[60] bg-black/50 transition-opacity md:hidden',
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <div
        className={cn(
          'fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-white z-[70] transform transition-transform duration-300 ease-in-out md:hidden flex flex-col',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-6 flex items-center justify-between border-b border-zinc-100">
          <span className="font-serif text-2xl font-bold text-[#FF0000]">Coca-Cola</span>
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-6 h-6 text-zinc-500" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-lg font-bold uppercase tracking-wide text-zinc-900"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="p-6 border-t border-zinc-100">
          <Link
            to="/products"
            className="w-full flex items-center justify-center px-6 py-4 bg-[#FF0000] text-white rounded-full font-bold uppercase tracking-wide"
          >
            Shop Now
          </Link>
        </div>
      </div>

      <CartDrawer />
    </>
  );
}
