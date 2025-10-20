
import React from 'react';
import { useCart } from '../context/CartContext';
import PageHeader from '../components/PageHeader';

const Cart: React.FC = () => {
  const { cart } = useCart();

  return (
    <div>
      <PageHeader title="Your Shopping Cart" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p>Number of items in cart: {cart.length}</p>
        <pre>{JSON.stringify(cart, null, 2)}</pre>
      </div>
    </div>
  );
};

export default Cart;
