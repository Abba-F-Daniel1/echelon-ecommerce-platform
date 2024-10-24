import React from 'react'
import { Link } from 'react-router-dom'
import { useOffers } from "../hooks/useOffers";
import OfferCard from './common/card/OfferCard';
import { FaAngleDoubleRight } from 'react-icons/fa';

const Brands = ({ brands }) => {
  const offers = useOffers();
  return (
    <div>
      <div className=''>
        {brands.map((brand, index) => (
          <div key={index} className='my-8'>
            <div className="flex justify-between items-center">
              <div className="uppercase font-body font-semibold text-4xl leading-loose text-primary">{brand.name}</div>
              <div className='flex items-center'>
                <Link to={brand.link} className='flex items-center justify-center font-body font-medium text-xl text-[#6E3640] space-x-1'>
                  <span>View More</span>
                  <FaAngleDoubleRight className='w-5 h-5' />
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto flex space-x-4 my-4">
              {offers.length > 0 && (
                <>
                  <OfferCard key={`${offers[0].id}-1`} offer={offers[0]} />
                  <OfferCard key={`${offers[1].id}-2`} offer={offers[1]} />
                  <OfferCard key={`${offers[0].id}-3`} offer={offers[0]} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Brands