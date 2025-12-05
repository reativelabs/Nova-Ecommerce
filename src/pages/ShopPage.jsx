import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import imgChair from '../assets/images/product-chair.png';
import imgHeadphones from '../assets/images/product-headphones.png';
import imgWatch from '../assets/images/product-watch.png';
import imgLamp from '../assets/images/product-lamp.png';
import imgBag from '../assets/images/product-bag.png';
import imgKeyboard from '../assets/images/product-keyboard.png';
import imgMug from '../assets/images/product-mug.png';
import imgPlant from '../assets/images/product-plant.png';

const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "Modern Office Chair",
        price: 199.99,
        category: "Furniture",
        image: imgChair,
        description: "Ergonomic office chair with lumbar support."
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 129.99,
        category: "Electronics",
        image: imgHeadphones,
        description: "Noise-cancelling wireless headphones."
    },
    {
        id: 3,
        name: "Smart Watch",
        price: 249.99,
        category: "Electronics",
        image: imgWatch,
        description: "Fitness tracker and smart watch."
    },
    {
        id: 4,
        name: "Minimalist Desk Lamp",
        price: 49.99,
        category: "Lighting",
        image: imgLamp,
        description: "LED desk lamp with adjustable brightness."
    },
    {
        id: 5,
        name: "Leather Laptop Bag",
        price: 89.99,
        category: "Accessories",
        image: imgBag,
        description: "Premium leather laptop bag."
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        price: 159.99,
        category: "Electronics",
        image: imgKeyboard,
        description: "RGB mechanical keyboard for gaming."
    },
    {
        id: 7,
        name: "Ceramic Coffee Mug",
        price: 14.99,
        category: "Home",
        image: imgMug,
        description: "Handcrafted ceramic coffee mug."
    },
    {
        id: 8,
        name: "Succulent Plant Set",
        price: 29.99,
        category: "Home",
        image: imgPlant,
        description: "Set of 3 indoor succulent plants."
    }
];

const ShopPage = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const categories = ['All', ...new Set(MOCK_PRODUCTS.map(p => p.category))];

    const filteredProducts = selectedCategory === 'All'
        ? MOCK_PRODUCTS
        : MOCK_PRODUCTS.filter(p => p.category === selectedCategory);

    return (
        <div className="bg-bg-light min-h-screen py-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore our curated collection of premium items designed to elevate your lifestyle.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${selectedCategory === category
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
export { MOCK_PRODUCTS }; // Export for use in other pages
