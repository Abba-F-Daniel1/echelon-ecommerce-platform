import React from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { Trash2, X } from "lucide-react";

const PopupCartCard = ({ isVisible, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // Animation variants
  const variants = {
    hidden: { opacity: 0, x: 300, y: -300 },
    visible: { opacity: 1, x: 0, y: 0 },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={variants}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-4 right-4 w-[500px] bg-white shadow-lg rounded-lg z-50"
        >
          <div className="p-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-montserrat text-3xl font-normal uppercase text-[#181818]">
                Cart
              </h2>
              <X className="cursor-pointer" size={24} onClick={onClose} />
            </div>

            <div
              className={`overflow-y-auto ${
                cartItems.length > 2 ? "max-h-[200px]" : ""
              }`}
            >
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={itemVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    layout
                  >
                    <Link to="/product" className="block">
                      <div className="m-4 flex space-x-4">
                        <img
                          src={item.images[0]}
                          alt="cart item"
                          className="w-24 h-24 bg-accent rounded object-cover"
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
                                  updateQuantity(
                                    item.id,
                                    Math.max(1, item.quantity - 1)
                                  );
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
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="space-y-4 mt-4">
              <Link
                to="/checkout"
                className="block w-full py-3 bg-primary text-accent font-montserrat text-2xl uppercase text-center"
              >
                Checkout
              </Link>
              <Link
                to="/cart"
                className="block w-full py-3 bg-[#F2F2F2] border border-background text-background font-montserrat text-2xl uppercase text-center"
              >
                View Cart
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PopupCartCard;
