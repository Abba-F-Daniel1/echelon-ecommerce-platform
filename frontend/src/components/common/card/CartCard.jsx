import React from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { Trash2 } from "lucide-react";

const CartCard = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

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
    <div className="">
      {cartItems.map((item) => (
        <div key={item.id} className="">
          <Link to="/product" className="block">
            <div className="m-4 flex space-x-4">
              <img
                src={item.images[0]}
                alt="cart item"
                className="w-24 h-24 bg-accent rounded"
              />
              <div className="w-full">
                <div className="flex justify-between">
                  <span className="text-black text-md font-bold">
                    {item.name}
                  </span>
                  <div
                    className="text-red-600 cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromCart(item.id);
                    }}
                  >
                    <Trash2 />
                  </div>
                </div>
                <p className="text-sm">Size: {item.size}</p>
                <p className="text-sm">Color: {item.color}</p>
                <div className="flex justify-between mt-2">
                  <p className="text-black text-xl font-bold ">
                    ${item.currentPrice}
                  </p>
                  <div className="flex items-center rounded-full h-8 w-28 justify-between px-3 shadow-md shadow-black overflow-hidden">
                    <FaMinus
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        updateQuantity(item.id, Math.max(1, item.quantity - 1));
                      }}
                    />
                    <motion.div
                      key={item.quantity}
                      initial="initial"
                      animate="increase"
                      variants={variants}
                      className="transition-all duration-75 ease-in-out font-semibold"
                    >
                      {item.quantity}
                    </motion.div>
                    <FaPlus
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        updateQuantity(
                          item.id,
                          Math.min(10, item.quantity + 1)
                        );
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
          <div className="border border-accent m-2 border-opacity-40"></div>
        </div>
      ))}
    </div>
  );
};

export default CartCard;
