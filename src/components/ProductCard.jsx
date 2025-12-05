import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100">
            <Link to={`/product/${product.id}`} className="block relative group">
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                </div>
            </Link>
            <div className="p-4">
                <div className="mb-2">
                    <p className="text-sm text-gray-500">{product.category}</p>
                    <Link to={`/product/${product.id}`} className="block">
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-primary transition-colors line-clamp-1">
                            {product.name}
                        </h3>
                    </Link>
                </div>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="p-2 rounded-full bg-secondary text-primary hover:bg-primary hover:text-white transition-colors duration-200"
                        aria-label="Add to cart"
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
