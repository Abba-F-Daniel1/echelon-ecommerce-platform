import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import OfferCard from "../components/common/card/OfferCard";
import HandpickedCard from "../components/common/card/HandpickedCard";

const Wishlist = () => {
  const { wishlist } = useContext(WishlistContext);

  if (wishlist.length === 0) {
    return (
      <div className="w-full flex items-center justify-center min-h-52">
        <div className="font-body text-xl">
          Your Wishlist is currently empty.
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">Your Wishlist</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) =>
          item.type === "offer" ? (
            <OfferCard key={item.id} offer={item} />
          ) : (
            <HandpickedCard key={item.id} item={item} />
          )
        )}
      </div>
    </div>
  );
};

export default Wishlist;