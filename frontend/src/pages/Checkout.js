import React, { useState } from 'react';
import { LucideArrowLeft, Store, Tag, Trash2 } from 'lucide-react';
import { FaMinus, FaPlus } from 'react-icons/fa';
import { motion } from 'framer-motion';
import PhoneInput from '../components/common/phoneinput';



const Checkout = () => {
  const [cart] = useState([
    {
      id: 1,
      name: "Men's Trendy Casual Sneakers",
      size: "Large",
      color: "Brown",
      price: 120,
      quantity: 1,
      image: "/images/offers/sneaker.svg",
    },
    {
      id: 2,
      name: "Men's Trendy Casual Sneakers",
      size: "Large",
      color: "Brown",
      price: 120,
      quantity: 1,
      image: "/images/offers/sneaker.svg",
    },
    {
      id: 3,
      name: "Men's Trendy Casual Sneakers",
      size: "Large",
      color: "Brown",
      price: 120,
      quantity: 1,
      image: "/images/offers/sneaker.svg",
    }
  ]);



  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [acceptedTerms, setAcceptedTerms] = useState(false);


  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.2; // 20% discount
  const deliveryFee = 20;
  const total = subtotal - discount + deliveryFee;

  // Animation variants
  const variants = {
    increase: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 400, damping: 30 },
    },
    decrease: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 400, damping: 30 },
    },
    initial: { opacity: 0, y: 20 },
  };

  return (
    <div className="font-montserrat min-h-screen bg-gray-50 p-4 mt-16 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section */}
          <div className="flex-1">
            <div className="flex items-center mb-8">
              <LucideArrowLeft className="w-6 h-6" />
              <h1 className="text-[32px] font-bold ml-2">Checkout</h1>
            </div>

            {/* Contact Information */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h2 className="font-semibold mb-4 text-[16px] text-[#282828]" >1. Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4">
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">first name</label>
                  <input
                    type="text"
                    className="w-full border rounded-md p-2"
                    placeholder="Lase"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">last Name</label>
                  <input
                    type="text"
                    className="w-full border rounded-md p-2"
                    placeholder="Lase"
                  />
                </div>
                <div>
                  <PhoneInput />
                </div>
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">e-mail</label>
                  <input
                    type="email"
                    className="w-full border rounded-md p-2"
                    placeholder="example@gmail.com"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h2 className="font-semibold text-[16px] text-[#282828] mb-4">2. Delivery method</h2>
              <div className="flex gap-4 mb-4 text-[16px] text-[#282828] font-semibold">
                <button
                  className={`flex items-center gap-2 px-4 py-2 rounded-md ${deliveryMethod === 'pickup'
                    ? 'bg-purple-100 text-purple-700 border-purple-700'
                    : 'border'
                    }`}
                  onClick={() => setDeliveryMethod('pickup')}
                >
                  <Store className="w-5 h-5 text-[#6C6C6C]" />
                  Pickup
                </button>
                <button
                  className={`flex items-center gap-2 px-4 py-2 rounded-md ${deliveryMethod === 'delivery'
                    ? 'bg-[#ECECEC] text-[#282828] border border-primary'
                    : 'border'
                    }`}
                  onClick={() => setDeliveryMethod('delivery')}
                >
                  <img src="./images/assets/delivery-svgrepo.svg" alt="Delivery" className="w-5 h-5" />
                  Delivery
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase  mb-1">delivery date</label>
                  <input
                    type="date"
                    className="w-full border  bg-[#ECECEC] rounded-md p-1.5"
                    defaultValue="2024-07-02"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">convinient date</label>
                  <select className="w-full border rounded-md p-2">
                    <option>1 pm - 6 pm</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">country</label>
                  <select className="w-full border rounded-md p-2">
                    <option>Nigeria</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">state</label>
                  <select className="w-full border rounded-md p-2">
                    <option>Oyo</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">city</label>
                  <select className="w-full border rounded-md p-2">
                    <option>Ibadan</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="font-semibold text-[16px] text-[#282828] mb-4">3. Payment method</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="p-4 border bg-[#ECECEC] rounded-md flex items-center justify-center">
                  <img src="/images/assets/mastercard.svg" alt="Mastercard" className="h-5" />
                </button>
                <button className="p-4 border rounded-md border-primary flex items-center justify-center bg-[#ECECEC]">
                  <img src="/images/assets/visa_inc_logo.svg" alt="Visa" className="h-5" />
                </button>
                <button className="p-4 border bg-[#ECECEC] rounded-md flex items-center justify-center">
                  <img src="/images/assets/apple-pay.svg" alt="Apple Pay" className="h-5" />
                </button>
                <button className="p-4 border font-bold bg-[#ECECEC] text-[#6B6B6B] text-sm rounded-md flex items-center uppercase justify-center">
                  other
                </button>
              </div>
            </div>
          </div>

          {/* Right Section - Cart Summary */}
          <div className="lg:w-96">
            <div className="bg-white p-6 rounded-lg shadow-md shadow-black">
              <h2 className="font-semibold text-[16px] text-[#282828] mb-4">Review your Cart</h2>
              <div className="space-y-4 border rounded-md p-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-semibold text-[15px]">{item.name}</h3>
                        <Trash2 className="w-4 h-4 text-red-500 cursor-pointer" />
                      </div>
                      <p className="text-[10px] text-gray-600"><span className='text-black'>Size:</span> {item.size}</p>
                      <p className="text-[10px] text-gray-600"><span className='text-black'>Color:</span> {item.color}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="font-semibold text-[18px] text-black">${item.price}</span>
                        <div className="flex items-center rounded-full h-5 w-20 justify-between px-3 shadow-md shadow-black overflow-hidden">
                          <FaMinus
                            className="cursor-pointer text-[#6C6C6C] text-[10px]"
                            onClick={(e) => {
                              e.preventDefault();
                              // updateQuantity(item.id, Math.max(1, item.quantity - 1));
                            }}
                          />
                          <motion.div
                            key={item.quantity}
                            initial="initial"
                            animate="increase"
                            variants={variants}
                            className="transition-all duration-75 ease-in-out font-bold text-[10px] text-black"
                          >
                            {item.quantity}
                          </motion.div>
                          <FaPlus
                            className="cursor-pointer text-[10px]"
                            onClick={(e) => {
                              e.preventDefault();
                              // // updateQuantity(
                              //   item.id,
                              //   Math.min(10, item.quantity + 1)
                              // );
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className='mt-4 border-t-2'></div>

              <div className="mt-4 pt-6 p-3 border rounded-md">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-[15px]">Order Summary</h3>
                    <span className='text-[12px]'>ORD-8493-XY61</span>
                  </div>
                  <div className="flex justify-between text-[16px] text-gray-600">
                    <span>Subtotal</span>
                    <span className='font-semibold text-black'>${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[16px] text-red-500">
                    <span className='text-gray-600'>Discount (-20%)</span>
                    <span className='font-semibold text-[16px]'>-${discount}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className='font-semibold text-[16px] text-black'>${deliveryFee}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg pt-2">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex mb-4">
                    <div className="flex-1 relative text-[16px]">
                      <input
                        type="text"
                        placeholder="Add promo code"
                        className="w-full border pl-9 p-2"
                      />
                      <Tag className="w-4 h-4 text-gray-400 absolute left-2 top-1/2 -translate-y-1/2" />
                    </div>
                    <button className="bg-black text-white px-4 py-2">
                      Apply
                    </button>
                  </div>
                  <button className="w-full bg-primary text-white font-bold py-3 ">
                    Checkout →
                  </button>
                  <div className="flex items-center gap-2 mt-4">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="rounded text-primary"
                    />
                    <span className="text-[10px]">
                      By confirming the order, I accept the{' '}
                      <a href="#" className="underline text-primary ">terms of use</a> agreement
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;