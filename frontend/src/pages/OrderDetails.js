import React from 'react';
import { FaUserAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa'; // Icons for user, email, phone
import { FiExternalLink, FiX, FiMoreVertical } from 'react-icons/fi'; // Icons for external link, close button, and more

const OrderDetails = () => {
  // Removed setOrderItems
  const orderItems = [
    {
      id: 1,
      name: "Men’s Trendy Casual Sneaker",
      price: 120.00,
      image: "./images/assets/product1.png",
      quantity: 1
    },
    {
      id: 2,
      name: "Cardigan",
      price: 206.00,
      image: "./images/assets/placeh.png",
      quantity: 1
    },
    {
      id: 3,
      name: "Boucle Knit",
      price: 50.00,
      image: "./images/assets/product1.png",
      quantity: 1
    }
  ];

  // Calculate total price
  const totalPrice = orderItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6">
        <div className="bg-[#6E3640] flex justify-start items-center br-2 border-b-2 border-[#570a26] pb-2">
          <FiMoreVertical className="text-white text-xl cursor-pointer mr-2" />
          <h2 className="text-white text-lg font-semibold mr-auto">Order #302002</h2>
          <div className="flex space-x-2">
            <FiExternalLink className="text-white text-xl cursor-pointer" />
            <FiX className="text-white text-xl cursor-pointer" />
          </div>
        </div>

        {/* User Info */}
        <div className="mt-4 space-y-2">
          <p className="flex items-center text-sm">
            <FaUserAlt className="text-[#570a26] mr-2" /> John Doe
          </p>
          <p className="flex items-center text-sm">
            <FaEnvelope className="text-[#570a26] mr-2" /> Johndoe001@gmail.com
          </p>
          <p className="flex items-center text-sm">
            <FaPhoneAlt className="text-[#570a26] mr-2" /> 909 427 2910
          </p>
        </div>

        {/* Order List */}
        <div className="mt-6">
          <h3 className="font-semibold text-m mb-4">Order list</h3>
          {orderItems.map(item => (
            <div key={item.id} className="flex items-center mb-4 flex-wrap">
              <img
                src={item.image}
                alt={item.name}
                className="w-[50px] h-[50px] rounded-lg mr-4"
              />
              <div className="flex-grow">
                <p className="text-m">{item.name}</p>
                <p className="text-s text-black-500">{item.quantity} x ${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="flex justify-between items-center border-t mt-6 pt-3">
          <p className="font-semibold text-grey-500">Total</p>
          <p className="font-semibold">${totalPrice}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
