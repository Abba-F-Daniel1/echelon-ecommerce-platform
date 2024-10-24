import React, { useState, useContext, useEffect } from "react";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { WishlistContext } from "../../../context/WishlistContext";
import { useCart } from "../../../context/CartContext";
import PopupCartCard from "./PopupCartCard";

const OfferCard = ({ offer }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { addToWishlist, removeFromWishlist, isInWishlist } =
    useContext(WishlistContext);
  const [selectedSize, setSelectedSize] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % offer.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + offer.images.length) % offer.images.length
    );
  };

  const itemInWishlist = isInWishlist(offer.id);

  const handleWishlistToggle = () => {
    if (itemInWishlist) {
      removeFromWishlist(offer.id);
    } else {
      addToWishlist({ ...offer, type: "offer" });
    }
  };

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(offer);
    setShowPopup(true);
  };

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => {
        setShowPopup(false);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  const sizes = ["xs", "s", "m", "l", "xl", "xxl"];

  return (
    <>
      <PopupCartCard
        isVisible={showPopup}
        onClose={() => setShowPopup(false)}
      />

      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transition: "all 0.3s ease-in-out",
          height: isHovered ? "auto" : "fit-content",
        }}
      >
        <div className="bg-accent relative overflow-hidden">
          <button
            className="absolute top-4 right-4 p-1 z-10"
            onClick={handleWishlistToggle}
          >
            <Heart
              className={`w-6 h-6 ${
                itemInWishlist
                  ? "fill-[#6E3640] text-[#6E3640]"
                  : "text-primary"
              }`}
            />
          </button>
          <div className="relative">
            <img
              src={offer.images[currentImageIndex]}
              alt={offer.name}
              className="w-full h-70 object-cover"
            />
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2"
            >
              <ChevronLeft className="w-4 h-4 text-primary" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2"
            >
              <ChevronRight className="w-4 h-4 text-primary" />
            </button>
          </div>
          <h3 className="font-montserrat font-medium text-2xl text-background uppercase mt-4 px-4">
            {offer.name}
          </h3>
          <div className="flex items-center justify-between mt-2 px-4 pb-4">
            <div className="flex items-center">
              <span className="font-montserrat font-bold text-2xl text-primary mr-2">
                ₦{offer.currentPrice}
              </span>
              <span className="font-montserrat font-bold text-2xl text-custom-gray line-through mr-2">
                ₦{offer.originalPrice}
              </span>
              <span className="bg-custom-red bg-opacity-10 text-custom-red font-satoshi font-medium text-base px-2 py-1 rounded-full">
                -{offer.discount}%
              </span>
            </div>
            {offer.brandImage && (
              <div className="w-13 h-13 rounded-full overflow-hidden relative">
                <div className="absolute inset-0 rounded-full shadow-[0px_0px_1px_0px_#0000004D,0px_2px_4px_0px_#00000026]"></div>
                <img
                  src={offer.brandImage}
                  alt="Brand"
                  className="w-full h-full object-cover relative z-10"
                />
              </div>
            )}
          </div>
          <div
            style={{
              transition: "all 0.3s ease-in-out",
              maxHeight: isHovered ? "200px" : "0",
              opacity: isHovered ? 1 : 0,
              overflow: "hidden",
            }}
          >
            <div className="flex justify-between m-4 mb-4">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`flex-1 mx-1 py-3 text-center border border-primary transition-all duration-300 ease-in-out
                  ${
                    selectedSize === size
                      ? "bg-primary text-white"
                      : "bg-transparent text-primary hover:bg-primary hover:text-white"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  <span className="font-montserrat uppercase font-normal text-lg">
                    {size}
                  </span>
                </button>
              ))}
            </div>
            <div className="px-4 pb-4">
              <button
                className="w-full py-3 font-montserrat font-normal text-2xl uppercase transition-all duration-300 ease-in-out
                bg-primary text-white hover:bg-transparent hover:text-primary hover:border hover:border-primary"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OfferCard;
