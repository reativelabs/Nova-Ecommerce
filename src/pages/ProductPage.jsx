import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MOCK_PRODUCTS } from './ShopPage';

const ProductPage = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState('');

    useEffect(() => {
        const foundProduct = MOCK_PRODUCTS.find(p => p.id === parseInt(id));
        if (foundProduct) {
            setProduct(foundProduct);
            setActiveImage(foundProduct.image);
        }
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
                    <Link to="/shop" className="text-primary hover:underline">Return to Shop</Link>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    return (
        <div className="bg-white min-h-screen py-12">
            <div className="container mx-auto px-4">
                <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-primary mb-8 transition-colors">
                    <ArrowLeft size={20} className="mr-2" />
                    Back to Shop
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div className="space-y-4">
                        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-100">
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        {/* Thumbnail Gallery (Mock) */}
                        <div className="grid grid-cols-4 gap-4">
                            {[product.image, product.image, product.image, product.image].map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveImage(img)}
                                    className={`aspect-w-1 aspect-h-1 rounded-md overflow-hidden border-2 ${activeImage === img ? 'border-primary' : 'border-transparent'
                                        }`}
                                >
                                    <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div>
                        <div className="mb-6">
                            <span className="text-sm font-medium text-primary mb-2 block">{product.category}</span>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex items-center text-yellow-400">
                                    <Star size={20} fill="currentColor" />
                                    <Star size={20} fill="currentColor" />
                                    <Star size={20} fill="currentColor" />
                                    <Star size={20} fill="currentColor" />
                                    <Star size={20} fill="currentColor" />
                                </div>
                                <span className="text-gray-500">(128 reviews)</span>
                            </div>
                            <p className="text-3xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                {product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                        </div>

                        <div className="border-t border-b border-gray-200 py-6 mb-8">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="flex items-center border border-gray-300 rounded-lg">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="px-4 py-2 font-medium text-gray-900">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                                <button
                                    onClick={handleAddToCart}
                                    className="flex-1 bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart size={20} />
                                    Add to Cart
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 text-gray-600">
                                <Truck size={24} className="text-primary" />
                                <div>
                                    <span className="block font-medium text-gray-900">Free Delivery</span>
                                    <span className="text-sm">Enter your postal code for availability</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600">
                                <ShieldCheck size={24} className="text-primary" />
                                <div>
                                    <span className="block font-medium text-gray-900">Return Delivery</span>
                                    <span className="text-sm">Free 30 Days Delivery Returns</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
