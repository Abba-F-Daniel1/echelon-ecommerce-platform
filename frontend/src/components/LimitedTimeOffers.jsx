import React from "react";
import OfferCard from "../components/common/card/OfferCard";
import Button from "../components/common/button/Button";
import { useOffers } from "../hooks/useOffers";

const LimitedTimeOffers = () => {
  const offers = useOffers();

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="font-montserrat font-normal text-3xl uppercase text-background text-center mb-8">
        Limited-Time Offers
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
      <div className="text-center mt-8">
        <Button
          label="View All"
          onClick={() => console.log("View all clicked")}
        />
      </div>
    </section>
  );
};

export default LimitedTimeOffers;
