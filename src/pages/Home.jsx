import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, ShieldCheck, CreditCard, Clock } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from './ShopPage';
import imgHero from '../assets/images/hero-banner.png';
import imgPromo from '../assets/images/promo-furniture.png';

const Home = () => {
    // Get featured products (first 4)
    const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

    return (
        <div className="bg-bg-light min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-slate-900 text-white py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={imgHero} alt="Hero Banner" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-2xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-light font-semibold text-sm mb-6 border border-primary/30">
                            New Collection 2025
                        </span>
                        <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight">
                            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-blue-400">Lifestyle</span>
                        </h1>
                        <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
                            Discover premium products designed for modern living. Quality, style, and innovation in every detail.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/shop" className="px-8 py-4 rounded-full bg-primary text-white font-bold hover:bg-primary-hover transition-all shadow-lg hover:shadow-primary/50 hover:-translate-y-1 flex items-center gap-2">
                                Shop Now <ArrowRight size={20} />
                            </Link>
                            <Link to="/about" className="px-8 py-4 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-all backdrop-blur-sm">
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Decorative Circle */}
                <div className="absolute -right-20 -bottom-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
            </section>

            {/* Features Section */}
            <section className="py-12 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <Truck size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Free Shipping</h3>
                                <p className="text-sm text-gray-500">On orders over $100</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Secure Payment</h3>
                                <p className="text-sm text-gray-500">100% secure payment</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <CreditCard size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Easy Returns</h3>
                                <p className="text-sm text-gray-500">30 days return policy</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">24/7 Support</h3>
                                <p className="text-sm text-gray-500">Dedicated support</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-primary font-semibold tracking-wider uppercase text-sm">Best Sellers</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Featured Products</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Our most popular items, loved by customers worldwide.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">
                            View All Products <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories/Promo Section */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 rounded-2xl transform rotate-3"></div>
                            <img
                                src={imgPromo}
                                alt="Interior Design"
                                className="relative rounded-2xl shadow-2xl w-full object-cover h-[400px]"
                            />
                        </div>
                        <div>
                            <span className="text-primary-light font-semibold tracking-wider uppercase text-sm">Limited Offer</span>
                            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Modern Furniture Collection</h2>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Upgrade your living space with our new collection of modern furniture.
                                Minimalist designs that blend functionality with aesthetics.
                                Get 20% off on all furniture items this week.
                            </p>
                            <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white text-gray-900 font-bold hover:bg-gray-100 transition-all">
                                Shop Collection <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20 bg-primary/5">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Subscribe to our Newsletter</h2>
                    <p className="text-gray-600 mb-8 max-w-xl mx-auto">
                        Get the latest updates on new products and upcoming sales.
                    </p>
                    <form className="max-w-md mx-auto flex gap-4">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                        <button className="px-8 py-3 rounded-full bg-primary text-white font-bold hover:bg-primary-hover transition-colors">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Home;
