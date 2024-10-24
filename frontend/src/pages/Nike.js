import React from "react";
import { ChevronDown } from "lucide-react";
import OfferCard from "../components/common/card/OfferCard";
import HandpickedCard from "../components/common/card/HandpickedCard";
import { useOffers } from "../hooks/useOffers";
import { useHandpicked } from "../hooks/useHandpicked";

const Nike_Collections = () => {
  // Fetches offers using the custom hook useOffers
  const offers = useOffers();

  // Fetches handpicked items using the custom hook useHandpicked
  const handpickedItems = useHandpicked();

  // Function to render OfferCard components
  const renderOfferCards = () => {
    return (
      // Grid layout to display offer cards responsively (up to 3 cards)
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-8">
        {offers.slice(0, 3).map((offer) => (
          // Each OfferCard is rendered with a unique key using the offer's ID
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    );
  };

  // Function to render HandpickedCard components
  const renderHandpickedCards = () => {
    return (
      // Similar grid layout to display handpicked items (up to 3 cards)
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {handpickedItems.slice(0, 3).map((item) => (
          // Each HandpickedCard is rendered with a unique key using the item's ID
          <HandpickedCard key={item.id} item={item} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white">
      {/* Hero Image Section */}
      {/* A full-width banner with a hero image of Nike products */}
      <div className="relative w-full h-[380px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/brands/nike.png"
            alt="Men's Collection"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Button */}
        {/* A button to filter items, styled with an icon and text */}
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
            {/* ChevronDown icon to indicate dropdown functionality */}
            <ChevronDown className="w-5 h-5 text-background" />
          </div>
        </div>

        {/* Offer Cards */}
        {/* Display the first set of offer cards using the renderOfferCards function */}
        {renderOfferCards()}

        {/* Handpicked Items */}
        {/* Display the first set of handpicked items using the renderHandpickedCards function */}
        {renderHandpickedCards()}

        {/* More Offers */}
        {/* Display another set of offer cards */}
        {renderOfferCards()}

        {/* More Handpicked Items */}
        {/* Display another set of handpicked items */}
        {renderHandpickedCards()}

        {/* Final Batch of Offers */}
        {/* Display the final batch of offer cards */}
        {renderOfferCards()}
      </div>
    </div>
  );
};

export default Nike_Collections;
