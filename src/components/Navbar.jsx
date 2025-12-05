import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { getCartCount } = useCart();

  const isActive = (path) => {
    return location.pathname === path ? 'text-primary after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary' : 'text-text-main hover:text-primary';
  };

  return (
    <nav className="sticky top-0 bg-white/95 backdrop-blur-md z-50 shadow-sm py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-2xl font-extrabold text-primary flex items-center gap-2">
          <span className="flex items-center text-accent"><ShoppingBag size={32} /></span>
          <span>Nova<span className="text-accent">Ecommerce</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/" className={`font-medium relative transition-colors ${isActive('/')}`}>Home</Link>
          <Link to="/shop" className={`font-medium relative transition-colors ${isActive('/shop')}`}>Shop</Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/cart" className="relative text-text-main hover:text-primary transition-colors">
            <ShoppingCart size={24} />
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </Link>
          <Link to="/account" className="text-text-main hover:text-primary transition-colors">
            <User size={24} />
          </Link>
          <Link to="/shop" className="inline-flex items-center justify-center px-6 py-2 rounded-full font-semibold transition-all duration-200 border-none bg-primary text-white hover:bg-primary-hover hover:-translate-y-px hover:shadow-md">
            Shop Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <Link to="/cart" className="relative text-text-main hover:text-primary transition-colors">
            <ShoppingCart size={24} />
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </Link>
          <div className="cursor-pointer text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white p-4 shadow-md flex flex-col gap-4 md:hidden">
          <Link to="/" className="font-medium py-2 border-b border-bg-light text-text-main hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/shop" className="font-medium py-2 border-b border-bg-light text-text-main hover:text-primary" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/account" className="font-medium py-2 border-b border-bg-light text-text-main hover:text-primary" onClick={() => setIsOpen(false)}>My Account</Link>
          <Link to="/shop" className="inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-all duration-200 border-none bg-primary text-white hover:bg-primary-hover hover:-translate-y-px hover:shadow-md w-full mt-4 text-center" onClick={() => setIsOpen(false)}>
            Shop Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
