import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaAngleRight, FaArrowRight, FaTag } from 'react-icons/fa';
import CartCard from '../components/common/card/CartCard';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, setCartItems } = useCart(); // Assuming setCartItems is a function to update cart items
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch cart items from API
  const fetchCartItems = async () => {
    try {
      const response = await fetch('https://api-echelon.vercel.app/products'); 
      if (!response.ok) {
        throw new Error('Failed to fetch cart items');
      }
      const data = await response.json();
      setCartItems(data); // Update context with fetched cart items
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []); // Empty dependency array to fetch on mount

  const subtotal = cartItems.reduce((total, item) => total + item.currentPrice * item.quantity, 0);
  const discount = subtotal * 0.4; // 40% discount
  const deliveryFee = 20;
  const total = subtotal - discount + deliveryFee;

  if (loading) {
    return <div>Loading...</div>; // Loading state
  }

  if (error) {
    return <div>Error: {error}</div>; // Error state
  }

  return (
    <div className='w-full px-4 lg:px-20 pt-20 flex flex-col gap-8'>
      <div className='flex flex-col lg:flex-row justify-between'>
        <div className='flex items-center self-center lg:self-start mb-4 lg:mb-0'>
          <Link to="/" className="text-gray-350">Home</Link>
          <FaAngleRight className="mx-2" />
          <span>Cart</span>
        </div>
        <Link to="/" className="underline text-center lg:text-left">
          Continue Shopping
        </Link>
      </div>

      <div className='mb-8 flex flex-col lg:flex-row lg:space-x-4'>
        <div className='w-full lg:w-[60%] border shadow rounded-lg mb-4 lg:mb-0'>
          <h2 className="text-2xl font-bold mb-4 p-4">Shopping Cart</h2>
          {cartItems.map(item => (
            <CartCard key={item.id} item={item} /> 
          ))}
        </div>

        <div className='w-full lg:w-[40%] h-full border rounded-lg shadow p-4 text-gray-500'>
          <div className="flex justify-between pb-2">
            <h2 className="text-black font-bold text-lg">Order Summary</h2>
            <p className='text-sm'>ORD-8493-XY61</p>
          </div>
          <div className="flex justify-between pb-2">
            <p>Subtotal</p>
            <p className="text-black font-bold">${subtotal.toFixed(2)}</p>
          </div>
          <div className="flex justify-between pb-2">
            <p>Discount(-40%)</p>
            <p className="text-red-500 font-bold">-${discount.toFixed(2)}</p>
          </div>
          <div className="flex justify-between pb-2">
            <p>Delivery Fee</p>
            <p className="text-black font-bold">${deliveryFee.toFixed(2)}</p>
          </div>
          <div className='border border-accent m-2'></div>
          <div className="flex justify-between">
            <p>Total</p>
            <p className="text-black text-lg font-bold">${total.toFixed(2)}</p>
          </div>
          <div className="w-full flex flex-col lg:flex-row justify-center items-center gap-2 mt-4">
            <div className="w-full flex items-center border-2 border-gray-300 bg-accent">
              <FaTag className="text-gray-500 ml-2" />
              <input
                type="text"
                placeholder="Enter coupon code"
                className="w-full text-sm text-gray-500 bg-accent px-2 py-2 border-none focus:outline-none"
              />
            </div>
            <button className="bg-black text-sm text-white px-6 py-2 mt-2 lg:mt-0 w-full lg:w-auto">
              Apply
            </button>
          </div>

          <Link
            to="/checkout"
            className='flex items-center justify-center text-sm gap-2 mt-4 p-2 cursor-pointer bg-primary text-white w-full'
          >
            Go to Checkout <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
