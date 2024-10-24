import React from 'react'
import OfferCard from "../components/common/card/OfferCard";
import { useOffers } from "../hooks/useOffers";

const RelatedItemsSection = () => {
    const offers = useOffers();
  return (
    <section className="bg-white py-12">
      <h2 className="font-montserrat font-normal text-3xl text-black mb-8">
        You may also like
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {offers.length > 0 && (
          <>
            <OfferCard key={`${offers[0].id}-1`} offer={offers[0]} />
            <OfferCard key={`${offers[0].id}-2`} offer={offers[0]} />
            <OfferCard key={`${offers[0].id}-3`} offer={offers[0]} />
          </>
        )}
      </div>
    </section>
  );
}

export default RelatedItemsSection