
import React from 'react';
import PageHeader from '../components/PageHeader';
import { menuData } from '../constants/data';
import type { Product } from '../types';
import Button from '../components/Button';
import { useCart } from '../context/CartContext';

const orderableItems: Product[] = [
    ...menuData.Brunch[0].items.map((item, i) => ({ ...item, id: 100+i, price: parseFloat(item.price), image: `https://picsum.photos/id/${110+i}/400/400`})),
    ...menuData.Dinner[1].items.map((item, i) => ({ ...item, id: 200+i, price: parseFloat(item.price), image: `https://picsum.photos/id/${120+i}/400/400`})),
];


const OrderOnline: React.FC = () => {
    const { addToCart, cart, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
    const [orderPlaced, setOrderPlaced] = React.useState(false);

    const handlePlaceOrder = () => {
        if (cart.length === 0) return;
        setOrderPlaced(true);
        clearCart();
    }
    
    if(orderPlaced){
        return (
            <>
                <PageHeader title="Thank You!" />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center max-w-2xl">
                    <p className="text-lg text-brand-text mb-6">
                       Your order has been placed successfully. It will be ready for pickup in approximately 20-25 minutes. We've sent a receipt to your email.
                    </p>
                    <Button onClick={() => setOrderPlaced(false)} variant="primary">Place Another Order</Button>
                </div>
            </>
        )
    }

  return (
    <>
      <PageHeader title="Order Online" subtitle="Enjoy your favorites from the comfort of your home. Available for pickup." />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                            <h2 className="text-2xl font-serif text-gray-900 mb-6">Menu</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {orderableItems.map(item => (
                                    <div key={item.id} className="bg-white shadow-sm rounded-sm overflow-hidden flex flex-col">
                                        <img src={item.image} alt={item.name} className="w-full h-48 object-cover" loading="lazy"/>
                                        <div className="p-4 flex flex-col flex-grow">
                                            <h3 className="text-lg font-serif text-gray-900">{item.name}</h3>
                                            <p className="text-sm text-gray-500 mt-1 flex-grow">{item.description}</p>
                                            <div className="flex justify-between items-center mt-4">
                                                <span className="font-semibold text-gray-700">${item.price.toFixed(2)}</span>
                                                <Button onClick={() => addToCart(item)} size="sm" variant="primary">Add</Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 bg-white p-6 shadow-md rounded-sm">
                                <h2 className="text-2xl font-serif text-gray-900 mb-4 border-b pb-2">Your Order</h2>
                                {cart.length === 0 ? (
                                    <p className="text-gray-500">Your cart is empty.</p>
                                ) : (
                                    <>
                                        <div className="space-y-4 max-h-96 overflow-y-auto">
                                            {cart.map(item => (
                                                <div key={item.id} className="flex justify-between items-center">
                                                    <div>
                                                        <p className="font-semibold">{item.name}</p>
                                                        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 rounded-full border text-gray-500 hover:bg-gray-100">-</button>
                                                        <span>{item.quantity}</span>
                                                        <button onClick={() => addToCart(item)} className="w-6 h-6 rounded-full border text-gray-500 hover:bg-gray-100">+</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-6 border-t pt-4 space-y-2">
                                            <div className="flex justify-between font-semibold">
                                                <span>Subtotal ({totalItems} items)</span>
                                                <span>${totalPrice.toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-gray-600">
                                                <span>Taxes & Fees</span>
                                                <span>${(totalPrice * 0.08).toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between font-bold text-lg text-gray-900">
                                                <span>Total</span>
                                                <span>${(totalPrice * 1.08).toFixed(2)}</span>
                                            </div>
                                        </div>
                                        <Button onClick={handlePlaceOrder} size="lg" variant="primary" className="w-full mt-6">Place Order</Button>
                                    </>
                                )}                </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default OrderOnline;
