import React from "react";
import { ChevronDown } from "lucide-react";
import OfferCard from "../components/common/card/OfferCard";
import HandpickedCard from "../components/common/card/HandpickedCard";
import { useOffers } from "../hooks/useOffers";
import { useHandpicked } from "../hooks/useHandpicked";

const WomenCollection = () => {
  const offers = useOffers();
  const handpickedItems = useHandpicked();

  return (
    <div className="bg-white">
      <div className="relative w-full h-[380px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/men&women/women.png"
            alt="Women's Collection"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="absolute inset-0 flex items-center mt-16 justify-center">
          <h1 className="font-montserrat font-bold text-6xl uppercase text-accent tracking-wider">
            Women
          </h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-end mt-4">
          <div className="bg-accent rounded-full px-4 py-2 flex items-center space-x-2 hover:bg-accent-dark transition-colors duration-300">
            <img
              src="/images/icon/filter.svg"
              alt="Filter Icon"
              className="w-[18px] h-[14px]"
            />
            <span className="font-montserrat font-semibold text-xl text-background">
              Filters
            </span>
            <ChevronDown className="w-5 h-5 text-background" />
          </div>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-8">
          {offers.slice(0, 3).map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {handpickedItems.slice(0, 3).map((item) => (
            <HandpickedCard key={item.id} item={item} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-8">
          {offers.slice(0, 3).map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {handpickedItems.slice(0, 3).map((item) => (
            <HandpickedCard key={item.id} item={item} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-8">
          {offers.slice(0, 3).map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default WomenCollection;