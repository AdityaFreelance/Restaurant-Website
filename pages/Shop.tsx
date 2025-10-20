
import React from 'react';
import PageHeader from '../components/PageHeader';
import { products } from '../constants/data';
import Button from '../components/Button';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

const Shop: React.FC = () => {
    const { addToCart } = useCart();
    
  return (
    <>
      <PageHeader
        title="Shop"
        subtitle="Bring a piece of our restaurant home with you. Explore our curated collection of goods."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product: Product) => (
                <div key={product.id} className="bg-white rounded-sm shadow-sm text-center group flex flex-col">
                    <div className="overflow-hidden">
                        <img src={product.image} alt={product.name} className="w-full h-auto object-cover aspect-square group-hover:scale-105 transition-transform duration-300" loading="lazy"/>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-lg font-serif text-gray-900">{product.name}</h3>
                        <p className="text-sm text-gray-500 mt-1 flex-grow">{product.description}</p>
                        <p className="text-lg font-semibold my-4">${product.price.toFixed(2)}</p>
                        <Button onClick={() => addToCart(product)} variant="secondary">Add to Cart</Button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default Shop;
